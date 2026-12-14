import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import { Job, JobDocument } from '../../DB/models/job.model.js';
import {
  Application,
  ApplicationDocument,
} from '../../DB/models/application.model.js';
import { Company, HCompanyDocument } from '../../DB/models/company.model.js';
import { JobApprovalStatus, JobStatus } from '../../common/enums/index.js';
import { MailService } from '../mail/mail.service.js';
import { QueryJobsDto } from './dto/query-jobs.dto.js';
import { AdminQueryJobsDto } from './dto/admin-query-jobs.dto.js';
import { RejectJobDto } from './dto/reject-job.dto.js';

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

@Injectable()
export class JobsService {
  private readonly _logger = new Logger(JobsService.name);

  constructor(
    @InjectModel(Job.name) private readonly _jobModel: Model<JobDocument>,
    @InjectModel(Application.name)
    private readonly _applicationModel: Model<ApplicationDocument>,
    @InjectModel(Company.name)
    private readonly _companyModel: Model<HCompanyDocument>,
    private readonly _mailService: MailService,
  ) {}

  async findAll(query: QueryJobsDto) {
    const { search, employmentType, experienceLevel, location } = query;
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const filter: Record<string, any> = {
      approvalStatus: JobApprovalStatus.APPROVED,
      status: JobStatus.ACTIVE,
    };
    if (employmentType) filter.employmentType = employmentType;
    if (experienceLevel) filter.experienceLevel = experienceLevel;
    if (location) filter.location = { $regex: new RegExp(location, 'i') };
    if (search) filter.$text = { $search: search };

    const [jobs, total] = await Promise.all([
      this._jobModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select('-rejectionReason -approvalStatus'),
      this._jobModel.countDocuments(filter),
    ]);

    return {
      success: true,
      results: jobs,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async findOne(id: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('Job not found');
    const job = await this._jobModel
      .findOne({
        _id: id,
        approvalStatus: JobApprovalStatus.APPROVED,
        status: JobStatus.ACTIVE,
      })
      .select('-rejectionReason -approvalStatus');
    if (!job) throw new NotFoundException('Job not found');
    return { success: true, results: job };
  }

  // ---- Jobs management for the admin (UC-12) ----

  // Jobs table: pending ones by default; filter by review status, open/closed and text.
  async adminFindAll(query: AdminQueryJobsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const filter: Record<string, unknown> = {
      approvalStatus: query.approvalStatus ?? JobApprovalStatus.PENDING,
    };
    if (query.status) filter.status = query.status;
    if (query.search) {
      const pattern = new RegExp(escapeRegex(query.search), 'i');
      filter.$or = [
        { title: pattern },
        { companyName: pattern },
        { location: pattern },
        { requiredSkills: pattern },
      ];
    }

    const [jobs, total] = await Promise.all([
      this._jobModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      this._jobModel.countDocuments(filter),
    ]);

    return {
      success: true,
      results: jobs,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async adminFindOne(id: string) {
    const job = await this._getJob(id);
    return { success: true, results: job };
  }

  async adminRemove(id: string) {
    const job = await this._getJob(id);
    const applications = await this._applicationModel.deleteMany({ job: job._id });
    await job.deleteOne();
    return {
      success: true,
      message: 'Job deleted',
      results: { _id: job._id, deletedApplications: applications.deletedCount },
    };
  }

  async approveJob(id: string) {
    const job = await this._getPendingJob(id);
    job.approvalStatus = JobApprovalStatus.APPROVED;
    job.rejectionReason = undefined;
    await job.save();
    this._notifyCompany(job, 'approved');
    return { success: true, message: 'Job approved', results: job };
  }

  async reject(id: string, dto: RejectJobDto) {
    const job = await this._getPendingJob(id);
    job.approvalStatus = JobApprovalStatus.REJECTED;
    job.rejectionReason = dto.rejectionReason;
    await job.save();
    this._notifyCompany(job, 'rejected');
    return { success: true, message: 'Job rejected', results: job };
  }

  private async _getJob(id: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('Job not found');
    const job = await this._jobModel.findById(id);
    if (!job) throw new NotFoundException('Job not found');
    return job;
  }

  private async _getPendingJob(id: string) {
    const job = await this._getJob(id);
    if (job.approvalStatus !== JobApprovalStatus.PENDING)
      throw new BadRequestException('This job has already been reviewed');
    return job;
  }

  // Emails the company about the review. Runs in the background: a mail failure
  // is logged and never undoes the review.
  private _notifyCompany(job: JobDocument, decision: 'approved' | 'rejected') {
    const send = async () => {
      const company = await this._companyModel
        .findById(job.company)
        .select('email companyName')
        .lean();
      if (!company) return;
      const paragraphs =
        decision === 'approved'
          ? [
              `Your job "${job.title}" was approved and is now published on CodeBridge Gaza.`,
              'You can follow the people who apply from your company dashboard.',
            ]
          : [
              `Your job "${job.title}" was not approved.`,
              ...(job.rejectionReason ? [`Reason: ${job.rejectionReason}`] : []),
              'You can edit the job from your company dashboard and it will be reviewed again.',
            ];
      await this._mailService.sendNotification(
        company.email,
        decision === 'approved' ? 'Your job was approved' : 'Your job was not approved',
        {
          name: company.companyName,
          title: decision === 'approved' ? 'Job approved' : 'Job not approved',
          paragraphs,
        },
      );
    };
    send().catch((error: unknown) =>
      this._logger.warn(
        `Could not email the company about job ${String(job._id)}: ${error instanceof Error ? error.message : String(error)}`,
      ),
    );
  }
}
