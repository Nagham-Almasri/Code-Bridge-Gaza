import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Job } from '../../DB/models/job.model.js';
import {
  Application,
  ApplicationDocument,
} from '../../DB/models/application.model.js';
import {
  ApplicationStatus,
  JobApprovalStatus,
  JobStatus,
} from '../../common/enums/index.js';
import { CV } from '../../DB/models/cv.model.js';
import {
  QueryCompanyApplicationsDto,
  UpdateApplicationStatusDto,
} from './dto/updateApplication.dto.js';
import { MailService } from '../mail/mail.service.js';

@Injectable()
export class ApplicationService {
  private readonly _logger = new Logger(ApplicationService.name);

  constructor(
    @InjectModel(Job.name)
    private readonly _jobModel: Model<Job>,
    @InjectModel(CV.name)
    private readonly _cvModel: Model<CV>,
    @InjectModel(Application.name)
    private readonly _applicationModel: Model<ApplicationDocument>,
    private readonly _mailService: MailService,
  ) {}

  async applyJob(userId: Types.ObjectId, jobId: Types.ObjectId) {
    const job = await this._jobModel.findById(jobId);

    if (!job) {
      throw new NotFoundException('Job not found');
    }
    const companyId = job.company;

    const normalizedCompanyId =
      companyId instanceof Types.ObjectId
        ? companyId
        : new Types.ObjectId(
            typeof companyId === 'string' ? companyId : (companyId as any).$oid,
          );

    if (
      job.status !== JobStatus.ACTIVE ||
      job.approvalStatus !== JobApprovalStatus.APPROVED ||
      (job.applicationDeadline && job.applicationDeadline < new Date())
    ) {
      throw new BadRequestException('Job is not available for application');
    }
    const cv = await this._cvModel.findOne({
      user: new Types.ObjectId(userId),
    });

    if (!cv?.pdfUrl) {
      throw new BadRequestException(
        'Save your CV, then press Download PDF on the CV preview page before applying',
      );
    }

    try {
      const application = await this._applicationModel.create({
        job: job._id,
        applicant: userId,
        company: normalizedCompanyId,
        cvUrl: cv.pdfUrl,
      });

      return {
        message: 'Application submitted successfully',
        id: application._id,
      };
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 11000
      ) {
        throw new ConflictException('You already applied to this job');
      }

      throw error;
    }
  }
  async getMyApplications(userId: Types.ObjectId) {
    const applications = await this._applicationModel
      .find({ applicant: userId })
      .populate('job', 'title location employmentType')
      .populate('company', 'companyName logo address')
      .sort({ createdAt: -1 });

    return {
      message: 'Applications retrieved successfully',
      applications,
    };
  }
  async updateApplicationStatus(
    companyId: Types.ObjectId,
    applicationId: Types.ObjectId,
    dto: UpdateApplicationStatusDto,
  ) {
    const application = await this._applicationModel.findOneAndUpdate(
      {
        _id: applicationId,
        company: companyId,
      },
      {
        $set: { status: dto.status },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!application) {
      throw new NotFoundException(
        'Application not found or you are not authorized to update it',
      );
    }
    this._notifyApplicant(application);

    return {
      message: 'Application status updated successfully',
      application,
    };
  }

  // Every application the company received, newest first, with the applicant and the job.
  async getCompanyApplications(
    companyId: Types.ObjectId,
    query: QueryCompanyApplicationsDto,
  ) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const filter: Record<string, unknown> = { company: companyId };
    if (query.status) filter.status = query.status;
    if (query.jobId) filter.job = new Types.ObjectId(query.jobId);

    const [applications, total] = await Promise.all([
      this._applicationModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .populate('applicant', 'fullName email profileImage major experienceLevel')
        .populate('job', 'title location employmentType status')
        .lean(),
      this._applicationModel.countDocuments(filter),
    ]);

    return {
      success: true,
      results: applications,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  // Emails the applicant when the company accepts or rejects them. Runs in the
  // background: a mail failure is logged and never undoes the decision.
  private _notifyApplicant(application: ApplicationDocument) {
    if (application.status === ApplicationStatus.PENDING) return;
    const accepted = application.status === ApplicationStatus.ACCEPTED;
    const send = async () => {
      const full = await this._applicationModel
        .findById(application._id)
        .populate<{ applicant: { email: string; fullName: string } | null }>(
          'applicant',
          'email fullName',
        )
        .populate<{ job: { title: string; companyName: string } | null }>(
          'job',
          'title companyName',
        )
        .lean();
      if (!full?.applicant || !full.job) return;
      await this._mailService.sendNotification(
        full.applicant.email,
        accepted ? 'Good news about your application' : 'An update on your application',
        {
          name: full.applicant.fullName,
          title: accepted ? 'Your application was accepted' : 'Your application was not accepted',
          paragraphs: accepted
            ? [
                `${full.job.companyName} accepted your application for "${full.job.title}".`,
                'The company will contact you by email about the next steps.',
              ]
            : [
                `${full.job.companyName} decided not to move forward with your application for "${full.job.title}".`,
                'Keep going: new opportunities are added on CodeBridge Gaza every week.',
              ],
        },
      );
    };
    send().catch((error: unknown) =>
      this._logger.warn(
        `Could not email the applicant of application ${String(application._id)}: ${error instanceof Error ? error.message : String(error)}`,
      ),
    );
  }
  async getJobApplications(companyId: Types.ObjectId, jobId: Types.ObjectId) {
    const job = await this._jobModel.findOne({
      _id: jobId,
      company: companyId,
    });

    if (!job) {
      throw new NotFoundException(
        'Job not found or you are not authorized to access it',
      );
    }

    const applications = await this._applicationModel
      .find({
        job: job._id,
        company: companyId,
      })
      .populate(
        'applicant',
        'fullName email profileImage major experienceLevel',
      )
      .sort({ createdAt: -1 });

    return {
      message: 'Job applications retrieved successfully',
      applications,
    };
  }
}
