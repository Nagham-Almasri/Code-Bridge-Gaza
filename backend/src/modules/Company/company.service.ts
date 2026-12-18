import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Company, HCompanyDocument } from '../../DB/models/company.model.js';
import { isValidObjectId, Model, SortOrder, Types } from 'mongoose';
import { Job, JobDocument } from '../../DB/models/job.model.js';
import { User, UserDocument } from '../../DB/models/user.model.js';
import {
  Application,
  ApplicationDocument,
} from '../../DB/models/application.model.js';
import { AddCompanyDto } from './dto/add-company.dto.js';
import { UpdateCompanyDto } from './dto/update-company.dto.js';
import { createOtp } from '../../common/security/otp.js';
import { MailService } from '../mail/mail.service.js';
import { compare } from '../../common/security/hash.js';
import { DeleteAccountDto } from './dto/delete-company.dto.js';
import { SearchCompanyDto } from './dto/search-company.dto.js';
import {
  AccountStatus,
  ApplicationStatus,
  JobApprovalStatus,
  JobStatus,
} from '../../common/enums/index.js';
import {
  AdminQueryCompaniesDto,
  CompanySort,
  UpdateCompanyStatusDto,
  VerifyCompanyDto,
} from './dto/admin-companies.dto.js';
import { CloudinaryService } from '../../common/services/cloudinary.service.js';
import {
  CreateJobDto,
  JobSort,
  QueryCompanyJobsDto,
  UpdateJobDto,
  UpdateJobStatusDto,
} from './dto/company-jobs.dto.js';

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Never sent back: the password and the one-time codes.
const COMPANY_SECRETS =
  '-password -confirmEmailOtp -emailOtpExpiresAt -resetPasswordOtp -resetPasswordOtpExpiresAt';

const COMPANY_SORTS: Record<CompanySort, Record<string, SortOrder>> = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  name: { companyName: 1 },
};

const RECENT_LIMIT = 5;

// Turns [{ _id: 'pending', count: 2 }] into { pending: 2, ... } with every key present.
const toCounts = <T extends string>(rows: { _id: T; count: number }[], keys: T[]) => {
  const counts = Object.fromEntries(keys.map((k) => [k, 0])) as Record<T, number>;
  for (const row of rows) if (row._id in counts) counts[row._id] = row.count;
  return counts;
};

const JOB_SORTS: Record<JobSort, Record<string, SortOrder>> = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  title: { title: 1 },
};

@Injectable()
export class CompanyService {
  private readonly _logger = new Logger(CompanyService.name);

  constructor(
    @InjectModel(Company.name)
    private readonly _companyModel: Model<HCompanyDocument>,
    private readonly _mailService: MailService,
    private readonly _cloudinaryService: CloudinaryService,
    @InjectModel(Job.name) private readonly _jobModel: Model<JobDocument>,
    @InjectModel(Application.name)
    private readonly _applicationModel: Model<ApplicationDocument>,
    @InjectModel(User.name) private readonly _userModel: Model<UserDocument>,
  ) {}
  async addCompany(addCompanyDto: AddCompanyDto) {
    const email = addCompanyDto.email.toLowerCase().trim();
    const [existsCompany, userWithEmail] = await Promise.all([
      this._companyModel.findOne({
        $or: [{ email }, { companyName: addCompanyDto.companyName }],
      }),
      // One email signs in to one account, so it cannot belong to a user too.
      this._userModel.exists({ email }),
    ]);
    if (existsCompany || userWithEmail)
      throw new ConflictException('Company name or email already exists');
    const { otp, hashedOtp, expiresAt } = await createOtp();

    const newCompany = new this._companyModel({
      ...addCompanyDto,
      confirmEmailOtp: hashedOtp,
      emailOtpExpiresAt: expiresAt,
    });
    await newCompany.save();

    const emailSent = await this._mailService
      .sendVerficationOtp(newCompany.email, otp, newCompany.companyName)
      .then(() => true)
      .catch(() => false);
    return {
      message: emailSent
        ? 'Company created and is waiting for admin approval'
        : 'Company created, but the verification email could not be sent. Use "resend code" to get a new one.',
      emailSent,
      company: {
        id: newCompany._id,
        companyName: newCompany.companyName,
        email: newCompany.email,
      },
    };
  }
  async updateCompany(
    companyId: Types.ObjectId,
    updateCompanyDto: UpdateCompanyDto,
  ) {
    const company = await this._companyModel.findByIdAndUpdate(
      companyId,
      { $set: updateCompanyDto },
      { new: true, runValidators: true },
    );
    if (!company) throw new NotFoundException('Company not found');

    return {
      message: 'Company updated successfully',
      company: {
        id: company._id,
        companyName: company.companyName,
        description: company.description,
        address: company.address,
      },
    };
  }
  async uploadLogo(companyId: Types.ObjectId, file: Express.Multer.File) {
    const company = await this._companyModel.findById(companyId);

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    const oldLogo = company.logo;

    const newLogo = await this._cloudinaryService.uploadImage(
      file,
      'COMPANY',
      companyId.toString(),
    );
    try {
      company.logo = newLogo;
      await company.save();
    } catch (error) {
      await this._cloudinaryService
        .deleteImage(newLogo.publicId)
        .catch(() => undefined);

      throw error;
    }
    if (oldLogo?.publicId) {
      await this._cloudinaryService
        .deleteImage(oldLogo.publicId)
        .catch(() => undefined);
    }
    return {
      message: 'Logo updated successfully',
      logo: newLogo,
    };
  }
  async removeLogo(companyId: Types.ObjectId) {
    const company = await this._companyModel.findById(companyId);

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    if (!company.logo?.publicId) {
      throw new NotFoundException('Company has no logo');
    }

    const oldLogo = company.logo;

    company.logo = null;
    await company.save();

    await this._cloudinaryService.deleteImage(oldLogo.publicId);

    return {
      message: 'Company logo removed successfully',
    };
  }
  async getCompanyById(companyId: Types.ObjectId) {
    const company = await this._companyModel
      .findById(companyId)
      .select(COMPANY_SECRETS)
      .lean();
    if (!company) throw new NotFoundException('Company not found');
    return company;
  }
  async searchCompany(searchCompanyDto: SearchCompanyDto) {
    const { search, limit = 10, page = 1 } = searchCompanyDto;
    const skip = (page - 1) * limit;
    const filter: Record<string, unknown> = {
      approvedByAdmin: true,
      status: AccountStatus.ACTIVE,
    };
    if (search) filter.companyName = { $regex: search, $options: 'i' };

    const [companies, total] = await Promise.all([
      this._companyModel
        .find(filter)
        .select('companyName description address logo')
        .skip(skip)
        .limit(limit),
      this._companyModel.countDocuments(filter),
    ]);
    return {
      companies: companies.map((company) => ({
        id: company._id,
        companyName: company.companyName,
        description: company.description,
        address: company.address,
        logo: company.logo,
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
  async deleteMyAccount(companyId: string, dto: DeleteAccountDto) {
    const company = await this._companyModel.findById(companyId);
    if (!company) throw new NotFoundException('Company not found');

    if (!(await compare(dto.password, company.password)))
      throw new UnauthorizedException('Incorrect password');

    await this._deleteCompanyData(company);

    return { message: 'Account deleted successfully' };
  }

  // ---- Jobs of the company (UC-14) ----

  // Submit a job request (UC-14). It stays pending until an admin approves it.
  async createJob(company: HCompanyDocument, dto: CreateJobDto) {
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
      message:
        'Job submitted. It will be published after the admin approves it.',
      results: job,
    };
  }

  // The company's own jobs, with how many people applied to each.
  async findMyJobs(company: HCompanyDocument, query: QueryCompanyJobsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const filter: Record<string, unknown> = { company: company._id };
    if (query.approvalStatus) filter.approvalStatus = query.approvalStatus;
    if (query.status) filter.status = query.status;
    if (query.search) filter.title = new RegExp(escapeRegex(query.search), 'i');

    const [jobs, total] = await Promise.all([
      this._jobModel
        .find(filter)
        .sort({ ...JOB_SORTS[query.sort ?? 'newest'], _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      this._jobModel.countDocuments(filter),
    ]);

    const counts = await this._applicationCounts(jobs.map((j) => j._id));
    return {
      success: true,
      results: jobs.map((j) => ({
        ...j,
        applicationsCount: counts.get(String(j._id)) ?? 0,
      })),
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async findMyJob(company: HCompanyDocument, id: string) {
    const job = await this._getOwnJob(company, id);
    const counts = await this._applicationCounts([job._id]);
    return {
      success: true,
      results: {
        ...job.toObject(),
        applicationsCount: counts.get(String(job._id)) ?? 0,
      },
    };
  }

  // Editing sends the job back to the admin for review, because the text
  // the admin approved is no longer the text that is published.
  async updateJob(company: HCompanyDocument, id: string, dto: UpdateJobDto) {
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
  async updateJobStatus(
    company: HCompanyDocument,
    id: string,
    dto: UpdateJobStatusDto,
  ) {
    const job = await this._getOwnJob(company, id);
    job.status = dto.status;
    await job.save();
    return { success: true, message: `Job is now ${dto.status}`, results: job };
  }

  // A job people already applied to cannot be deleted: close it instead.
  async removeJob(company: HCompanyDocument, id: string) {
    const job = await this._getOwnJob(company, id);
    const applications = await this._applicationModel.countDocuments({
      job: job._id,
    });
    if (applications > 0)
      throw new BadRequestException(
        `${applications} people applied to this job, so it cannot be deleted. Close it instead.`,
      );
    await job.deleteOne();
    return { success: true, message: 'Job deleted' };
  }

  // Another company's job is reported as not found, never as forbidden.
  private async _getOwnJob(company: HCompanyDocument, id: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('Job not found');
    const job = await this._jobModel.findOne({ _id: id, company: company._id });
    if (!job) throw new NotFoundException('Job not found');
    return job;
  }

  // ---- Company dashboard ----

  // Numbers for the company home page: jobs by review state, applications by
  // decision, the latest applications and the jobs with the most applicants.
  async getDashboard(company: HCompanyDocument) {
    const companyId = company._id;
    const [approvalRows, liveRows, applicationRows, recentApplications, topJobs] =
      await Promise.all([
        this._groupCount(this._jobModel, 'approvalStatus', { company: companyId }),
        this._groupCount(this._jobModel, 'status', {
          company: companyId,
          approvalStatus: JobApprovalStatus.APPROVED,
        }),
        this._groupCount(this._applicationModel, 'status', { company: companyId }),
        this._applicationModel
          .find({ company: companyId })
          .sort({ createdAt: -1 })
          .limit(RECENT_LIMIT)
          .populate('applicant', 'fullName email profileImage major')
          .populate('job', 'title')
          .select('job applicant status cvUrl createdAt')
          .lean(),
        this._applicationModel.aggregate<{ _id: Types.ObjectId; title: string; applications: number }>([
          { $match: { company: companyId } },
          { $group: { _id: '$job', applications: { $sum: 1 } } },
          { $sort: { applications: -1, _id: 1 } },
          { $limit: RECENT_LIMIT },
          { $lookup: { from: 'jobs', localField: '_id', foreignField: '_id', as: 'job' } },
          { $unwind: '$job' },
          { $project: { title: '$job.title', applications: 1 } },
        ]),
      ]);

    const approval = toCounts(approvalRows, Object.values(JobApprovalStatus));
    const live = toCounts(liveRows, Object.values(JobStatus));
    const applications = toCounts(applicationRows, Object.values(ApplicationStatus));

    return {
      success: true,
      results: {
        jobs: {
          total: approval.pending + approval.approved + approval.rejected,
          pendingApproval: approval.pending,
          approved: approval.approved,
          rejected: approval.rejected,
          // Approved jobs split by whether they still accept applications.
          open: live.active,
          closed: live.closed,
        },
        applications: {
          total: applications.pending + applications.accepted + applications.rejected,
          ...applications,
        },
        recentApplications,
        topJobs,
      },
    };
  }

  // ---- Companies management for the admin ----

  // Companies table: search, filter, sort and page, with the number of jobs of each.
  async adminFindAll(query: AdminQueryCompaniesDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const filter: Record<string, unknown> = {};
    if (query.status) filter.status = query.status;
    if (query.verified !== undefined) filter.approvedByAdmin = query.verified;
    if (query.search) {
      const pattern = new RegExp(escapeRegex(query.search), 'i');
      filter.$or = [{ companyName: pattern }, { email: pattern }, { address: pattern }];
    }

    const [companies, total] = await Promise.all([
      this._companyModel
        .find(filter)
        .sort({ ...COMPANY_SORTS[query.sort ?? 'newest'], _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select('companyName email address logo status approvedByAdmin confirmEmailAt createdAt')
        .lean(),
      this._companyModel.countDocuments(filter),
    ]);

    const ids = companies.map((c) => c._id);
    const [jobs, applications] = await Promise.all([
      this._groupCount(this._jobModel, 'company', { company: { $in: ids } }),
      this._groupCount(this._applicationModel, 'company', { company: { $in: ids } }),
    ]);
    const jobCounts = new Map(jobs.map((r) => [String(r._id), r.count]));
    const applicationCounts = new Map(applications.map((r) => [String(r._id), r.count]));

    return {
      success: true,
      results: companies.map((c) => ({
        ...c,
        emailConfirmed: !!c.confirmEmailAt,
        jobsCount: jobCounts.get(String(c._id)) ?? 0,
        applicationsCount: applicationCounts.get(String(c._id)) ?? 0,
      })),
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  // Company details: profile, jobs by review state, applications by decision, latest jobs.
  async adminFindOne(id: string) {
    const company = await this._getCompany(id);
    const [approvalRows, applicationRows, recentJobs] = await Promise.all([
      this._groupCount(this._jobModel, 'approvalStatus', { company: company._id }),
      this._groupCount(this._applicationModel, 'status', { company: company._id }),
      this._jobModel
        .find({ company: company._id })
        .sort({ createdAt: -1 })
        .limit(RECENT_LIMIT)
        .select('title status approvalStatus createdAt')
        .lean(),
    ]);
    const jobs = toCounts(approvalRows, Object.values(JobApprovalStatus));
    const applications = toCounts(applicationRows, Object.values(ApplicationStatus));

    return {
      success: true,
      results: {
        ...company.toObject(),
        emailConfirmed: !!company.confirmEmailAt,
        jobs: { total: jobs.pending + jobs.approved + jobs.rejected, ...jobs },
        applications: {
          total: applications.pending + applications.accepted + applications.rejected,
          ...applications,
        },
        recentJobs,
      },
    };
  }

  // A paused company is blocked on its next request and cannot log in.
  async adminUpdateStatus(id: string, dto: UpdateCompanyStatusDto) {
    const company = await this._getCompany(id);
    company.status = dto.status;
    await company.save();
    return {
      success: true,
      message: `Company is now ${dto.status}`,
      results: { _id: company._id, companyName: company.companyName, status: company.status },
    };
  }

  async adminVerify(id: string, dto: VerifyCompanyDto) {
    const company = await this._getCompany(id);
    company.approvedByAdmin = dto.verified;
    await company.save();
    return {
      success: true,
      message: dto.verified ? 'Company verified' : 'Company is no longer verified',
      results: {
        _id: company._id,
        companyName: company.companyName,
        approvedByAdmin: company.approvedByAdmin,
      },
    };
  }

  async adminRemove(id: string) {
    const company = await this._getCompany(id);
    const deleted = await this._deleteCompanyData(company);
    return {
      success: true,
      message: 'Company deleted',
      results: { _id: company._id, deleted },
    };
  }

  private async _getCompany(id: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('Company not found');
    const company = await this._companyModel.findById(id).select(COMPANY_SECRETS);
    if (!company) throw new NotFoundException('Company not found');
    return company;
  }

  // Deletes the company with its jobs and the applications sent to it.
  private async _deleteCompanyData(company: HCompanyDocument) {
    const [applications, jobs] = await Promise.all([
      this._applicationModel.deleteMany({ company: company._id }),
      this._jobModel.deleteMany({ company: company._id }),
    ]);
    await company.deleteOne();

    // The logo on Cloudinary: a failure here must not undo the deletion.
    if (company.logo?.publicId) {
      await this._cloudinaryService
        .deleteImage(company.logo.publicId)
        .catch((error: unknown) =>
          this._logger.warn(
            `Could not delete the logo of company ${String(company._id)}: ${String(error)}`,
          ),
        );
    }
    return { jobs: jobs.deletedCount, applications: applications.deletedCount };
  }

  private _groupCount(model: Model<any>, field: string, match: Record<string, unknown>) {
    return model.aggregate<{ _id: any; count: number }>([
      { $match: match },
      { $group: { _id: `$${field}`, count: { $sum: 1 } } },
    ]);
  }

  private _assertDeadline(deadline?: Date) {
    if (deadline && deadline.getTime() <= Date.now())
      throw new BadRequestException(
        'applicationDeadline must be a future date',
      );
  }

  private async _applicationCounts(jobIds: Types.ObjectId[]) {
    const rows = await this._applicationModel.aggregate<{
      _id: Types.ObjectId;
      count: number;
    }>([
      { $match: { job: { $in: jobIds } } },
      { $group: { _id: '$job', count: { $sum: 1 } } },
    ]);
    return new Map(rows.map((r) => [String(r._id), r.count]));
  }
}
