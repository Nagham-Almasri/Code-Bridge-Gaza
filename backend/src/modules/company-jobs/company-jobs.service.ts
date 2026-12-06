import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model, SortOrder, Types } from 'mongoose';
import { Job, JobDocument } from '../../DB/models/job.model.js';
import { Application, ApplicationDocument } from '../../DB/models/application.model.js';
import { JobApprovalStatus, JobStatus } from '../../common/enums/index.js';
import {
  CreateJobDto,
  JobSort,
  QueryCompanyJobsDto,
  UpdateJobDto,
  UpdateJobStatusDto,
} from './dto/company-jobs.dto.js';

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SORTS: Record<JobSort, Record<string, SortOrder>> = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  title: { title: 1 },
};

// The company that signed in; AuthGuard puts it on req.account.
export interface CompanyAccount {
  _id: Types.ObjectId;
  companyName: string;
  email: string;
}

@Injectable()
export class CompanyJobsService {
  constructor(
    @InjectModel(Job.name) private readonly _jobModel: Model<JobDocument>,
    @InjectModel(Application.name)
    private readonly _applicationModel: Model<ApplicationDocument>,
  ) {}

  // Submit a job request (UC-14). It stays pending until an admin approves it.
  async create(company: CompanyAccount, dto: CreateJobDto) {
    this._assertDeadline(dto.applicationDeadline);
    const job = await this._jobModel.create({
      ...dto,
      company: company._id,
      companyName: company.companyName,
      companyEmail: company.email,
      approvalStatus: JobApprovalStatus.PENDING,
      status: JobStatus.ACTIVE,
    });
    return {
      success: true,
      message: 'Job submitted. It will be published after the admin approves it.',
      results: job,
    };
  }

  // The company's own jobs, with how many people applied to each.
  async findAll(company: CompanyAccount, query: QueryCompanyJobsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const filter: Record<string, unknown> = { company: company._id };
    if (query.approvalStatus) filter.approvalStatus = query.approvalStatus;
    if (query.status) filter.status = query.status;
    if (query.search) filter.title = new RegExp(escapeRegex(query.search), 'i');

    const [jobs, total] = await Promise.all([
      this._jobModel
        .find(filter)
        .sort({ ...SORTS[query.sort ?? 'newest'], _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      this._jobModel.countDocuments(filter),
    ]);

    const counts = await this._applicationCounts(jobs.map((j) => j._id));
    return {
      success: true,
      results: jobs.map((j) => ({ ...j, applicationsCount: counts.get(String(j._id)) ?? 0 })),
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async findOne(company: CompanyAccount, id: string) {
    const job = await this._getOwnJob(company, id);
    const counts = await this._applicationCounts([job._id]);
    return {
      success: true,
      results: { ...job.toObject(), applicationsCount: counts.get(String(job._id)) ?? 0 },
    };
  }

  // Editing sends the job back to the admin for review, because the text
  // the admin approved is no longer the text that is published.
  async update(company: CompanyAccount, id: string, dto: UpdateJobDto) {
    const job = await this._getOwnJob(company, id);
    // Only the fields that were sent: the others stay as they are.
    const changes = Object.fromEntries(
      Object.entries(dto).filter(([, value]) => value !== undefined),
    );
    if (Object.keys(changes).length === 0)
      throw new BadRequestException('Send at least one field to change');
    this._assertDeadline(dto.applicationDeadline);

    Object.assign(job, changes);
    const wasReviewed = job.approvalStatus !== JobApprovalStatus.PENDING;
    job.approvalStatus = JobApprovalStatus.PENDING;
    job.rejectionReason = undefined;
    await job.save();

    return {
      success: true,
      message: wasReviewed
        ? 'Job updated. It was sent back to the admin for review.'
        : 'Job updated.',
      results: job,
    };
  }

  // Close a job to stop new applications, or open it again.
  async updateStatus(company: CompanyAccount, id: string, dto: UpdateJobStatusDto) {
    const job = await this._getOwnJob(company, id);
    job.status = dto.status;
    await job.save();
    return { success: true, message: `Job is now ${dto.status}`, results: job };
  }

  // A job people already applied to cannot be deleted: close it instead.
  async remove(company: CompanyAccount, id: string) {
    const job = await this._getOwnJob(company, id);
    const applications = await this._applicationModel.countDocuments({ job: job._id });
    if (applications > 0)
      throw new BadRequestException(
        `${applications} people applied to this job, so it cannot be deleted. Close it instead.`,
      );
    await job.deleteOne();
    return { success: true, message: 'Job deleted' };
  }

  // Another company's job is reported as not found, never as forbidden.
  private async _getOwnJob(company: CompanyAccount, id: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('Job not found');
    const job = await this._jobModel.findOne({ _id: id, company: company._id });
    if (!job) throw new NotFoundException('Job not found');
    return job;
  }

  private _assertDeadline(deadline?: Date) {
    if (deadline && deadline.getTime() <= Date.now())
      throw new BadRequestException('applicationDeadline must be a future date');
  }

  private async _applicationCounts(jobIds: Types.ObjectId[]) {
    const rows = await this._applicationModel.aggregate<{ _id: Types.ObjectId; count: number }>([
      { $match: { job: { $in: jobIds } } },
      { $group: { _id: '$job', count: { $sum: 1 } } },
    ]);
    return new Map(rows.map((r) => [String(r._id), r.count]));
  }
}
