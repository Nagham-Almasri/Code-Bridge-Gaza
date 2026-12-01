import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Job, JobDocument } from '../../DB/models/job.model.js';
import { Application, ApplicationDocument } from '../../DB/models/application.model.js';
import {
  ExperienceLevel,
  JobApprovalStatus,
  JobExperienceLevel,
  JobStatus,
} from '../../common/enums/index.js';
import { RecommendJobsDto } from './dto/recommend-jobs.dto.js';

// The profile fields job recommendations are built from.
export interface JobRecommendationProfile {
  _id: Types.ObjectId;
  skills?: string[];
  careerInterests?: string[];
  jobTitle?: string;
  experienceLevel?: ExperienceLevel;
}

const LEVELS_FOR_EXPERIENCE: Record<ExperienceLevel, JobExperienceLevel[]> = {
  [ExperienceLevel.STUDENT]: [JobExperienceLevel.ENTRY],
  [ExperienceLevel.FRESHGRADUATE]: [JobExperienceLevel.ENTRY],
  [ExperienceLevel.JUNIOR]: [JobExperienceLevel.ENTRY, JobExperienceLevel.MID],
  [ExperienceLevel.MIDLEVEL]: [JobExperienceLevel.MID, JobExperienceLevel.SENIOR],
};

const WEIGHTS = { skill: 2, title: 3, level: 2 };
const MAX_CANDIDATES = 200;
const JOB_FIELDS = '-rejectionReason -approvalStatus -companyEmail';

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const normalize = (values: (string | undefined)[] = []) => [
  ...new Set(values.map((v) => v?.trim().toLowerCase()).filter((v): v is string => !!v)),
];

@Injectable()
export class JobRecommendationsService {
  constructor(
    @InjectModel(Job.name) private readonly _jobModel: Model<JobDocument>,
    @InjectModel(Application.name)
    private readonly _applicationModel: Model<ApplicationDocument>,
  ) {}

  async recommend(user: JobRecommendationProfile, query: RecommendJobsDto) {
    const limit = query.limit ?? 10;
    const skills = normalize(user.skills);
    const roles = normalize([user.jobTitle, ...(user.careerInterests ?? [])]);
    const preferredLevels = user.experienceLevel
      ? (LEVELS_FOR_EXPERIENCE[user.experienceLevel] ?? [])
      : [];

    // Jobs the user already applied to are not suggested again,
    // and only open, approved jobs whose deadline has not passed are considered.
    const appliedIds = await this._applicationModel.distinct('job', { applicant: user._id });
    const baseFilter = {
      approvalStatus: JobApprovalStatus.APPROVED,
      status: JobStatus.ACTIVE,
      _id: { $nin: appliedIds },
      $or: [
        { applicationDeadline: { $exists: false } },
        { applicationDeadline: null },
        { applicationDeadline: { $gte: new Date() } },
      ],
    };

    const skillMatchers = skills.map((s) => new RegExp(`^${escapeRegex(s)}$`, 'i'));
    const roleMatchers = roles.map((r) => new RegExp(escapeRegex(r), 'i'));
    const matchConditions = [
      ...(skillMatchers.length ? [{ requiredSkills: { $in: skillMatchers } }] : []),
      ...(roleMatchers.length ? [{ title: { $in: roleMatchers } }] : []),
    ];

    const candidates = matchConditions.length
      ? await this._jobModel
          .find({ $and: [baseFilter, { $or: matchConditions }] })
          .sort({ createdAt: -1 })
          .limit(MAX_CANDIDATES)
          .select(JOB_FIELDS)
      : [];

    const scored = candidates
      .map((job) => {
        const reasons: string[] = [];
        let score = 0;

        const required = normalize(job.requiredSkills);
        const matchedSkills = job.requiredSkills.filter((s) =>
          skills.includes(s.trim().toLowerCase()),
        );
        if (matchedSkills.length) {
          score += matchedSkills.length * WEIGHTS.skill;
          reasons.push(`Matches your skills: ${matchedSkills.join(', ')}`);
        }

        const title = job.title.toLowerCase();
        const role = roles.find((r) => title.includes(r));
        if (role) {
          score += WEIGHTS.title;
          reasons.push(`Fits your target role: ${role}`);
        }

        if (job.experienceLevel && preferredLevels.includes(job.experienceLevel)) {
          score += WEIGHTS.level;
          reasons.push(`Fits your experience level (${job.experienceLevel})`);
        }

        const skillMatch = required.length
          ? Math.round((matchedSkills.length / required.length) * 100)
          : null;
        return { job, score, skillMatch, reasons };
      })
      .sort(
        (a, b) =>
          b.score - a.score ||
          (b.skillMatch ?? 0) - (a.skillMatch ?? 0),
      )
      .slice(0, limit);

    // Not enough matches: fill up with the newest jobs at the user's level.
    if (scored.length < limit) {
      const picked = scored.map((r) => r.job._id);
      const fillers = await this._jobModel
        .find({
          ...baseFilter,
          _id: { $nin: [...appliedIds, ...picked] },
          ...(preferredLevels.length ? { experienceLevel: { $in: preferredLevels } } : {}),
        })
        .sort({ createdAt: -1 })
        .limit(limit - scored.length)
        .select(JOB_FIELDS);
      for (const job of fillers) {
        scored.push({ job, score: 0, skillMatch: null, reasons: ['Newly posted job'] });
      }
    }

    return {
      success: true,
      results: scored,
      profileComplete: skills.length > 0 || roles.length > 0,
    };
  }
}
