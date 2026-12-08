import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model, SortOrder, Types } from 'mongoose';
import { User, UserDocument } from '../../DB/models/user.model.js';
import { MAX_SKILLS, UpdateProfileDto } from './dto/update-profile.dto.js';
import { CloudinaryService } from '../../common/services/cloudinary.service.js';
import { CV } from '../../DB/models/cv.model.js';
import {
  Enrollment,
  EnrollmentDocument,
} from '../../DB/models/enrollment.model.js';
import {
  Application,
  ApplicationDocument,
} from '../../DB/models/application.model.js';
import { Conversation } from '../../DB/models/conversation.model.js';
import { ChatMessage } from '../../DB/models/chat-message.model.js';
import {
  AccountRole,
  ApplicationStatus,
  EnrollmentStatus,
} from '../../common/enums/index.js';
import {
  AdminQueryUsersDto,
  UpdateUserStatusDto,
  UserSort,
} from './dto/admin-users.dto.js';

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Fields shown in the users table; secrets (password, OTPs, token hashes) are never selected.
const LIST_FIELDS = 'fullName email major jobTitle status profileImage createdAt';
const DETAIL_FIELDS =
  'fullName email major jobTitle bio status profileImage experienceLevel skills ' +
  'careerInterests phone location confirmEmailAt createdAt updatedAt';

const USER_SORTS: Record<UserSort, Record<string, SortOrder>> = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  name: { fullName: 1 },
};

// Enrollments the user dropped do not count as courses taken.
type CountRow = { _id: Types.ObjectId; count: number };

const TAKEN_STATUSES = [
  EnrollmentStatus.ENROLLED,
  EnrollmentStatus.IN_PROGRESS,
  EnrollmentStatus.COMPLETED,
];


@Injectable()
export class ProfileService {
  constructor(
    @InjectModel(User.name)
    private readonly _userModel: Model<UserDocument>,
    private readonly _cloudinaryService: CloudinaryService,
    @InjectModel(CV.name)
    private readonly _cvModel: Model<CV>,

    @InjectModel(Enrollment.name)
    private readonly _enrollmentModel: Model<EnrollmentDocument>,

    @InjectModel(Application.name)
    private readonly _applicationModel: Model<ApplicationDocument>,

    @InjectModel(Conversation.name)
    private readonly _conversationModel: Model<Conversation>,

    @InjectModel(ChatMessage.name)
    private readonly _chatMessageModel: Model<ChatMessage>,
  ) {}

  private readonly _logger = new Logger(ProfileService.name);

  // Get My Profile
  async getMyProfile(user: UserDocument) {
    const userId = user._id;
    const [cv, enrolledCoursesCount, appliedJobsCount] = await Promise.all([
      this._cvModel.findOne({ user: userId }).lean(),
      this._enrollmentModel.countDocuments({
        user: userId,
        status: {
          $in: [
            EnrollmentStatus.ENROLLED,
            EnrollmentStatus.IN_PROGRESS,
            EnrollmentStatus.COMPLETED,
          ],
        },
      }),

      this._applicationModel.countDocuments({
        applicant: userId,
      }),
    ]);
    return {
      success: true,
      message: 'Profile fetched successfully',
      results: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        major: user.major,
        bio: user.bio,
        profileImage: user.profileImage,
        experienceLevel: user.experienceLevel,
        skills: user.skills,
        phone: user.phone,
        location: user.location,
        jobTitle: user.jobTitle,
        careerInterests: user.careerInterests,

        education: cv?.education ?? [],
        experience: cv?.experience ?? [],

        enrolledCoursesCount,
        appliedJobsCount,
      },
    };
  }

  // Update My Profile
  async updateMyProfile(userId: string, dto: UpdateProfileDto) {
    const updatedUser = await this._userModel.findByIdAndUpdate(
      userId,
      { $set: dto },
      { returnDocument: 'after', runValidators: true },
    );

    if (!updatedUser) {
      throw new NotFoundException('User not found');
    }

    return this.getMyProfile(updatedUser);
  }

  // Upload Profile Photo
  async updateProfileImage(userId: string, file: Express.Multer.File) {
    const user = await this._userModel.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    const uploaded = await this._cloudinaryService.uploadImage(
      file,
      'PROFILE',
      userId,
    );

    const oldPublicId = user.profileImagePublicId;
    user.profileImage = uploaded.url;
    user.profileImagePublicId = uploaded.publicId;
    await user.save();

    if (oldPublicId)
      await this._cloudinaryService.deleteImage(oldPublicId).catch(() => null);

    return {
      success: true,
      message: 'Profile photo updated successfully',
      results: { profileImage: user.profileImage },
    };
  }

  // Skills (UC-04): one skill at a time. Names are matched ignoring case,
  // so "react" finds "React".

  async getSkills(userId: string) {
    const user = await this._getUser(userId);
    return { success: true, results: user.skills };
  }

  async addSkill(userId: string, skill: string) {
    const user = await this._getUser(userId);
    if (this._findSkill(user.skills, skill) !== -1)
      throw new ConflictException(`You already have the skill "${skill}"`);
    if (user.skills.length >= MAX_SKILLS)
      throw new BadRequestException(`You can add up to ${MAX_SKILLS} skills`);

    user.skills.push(skill);
    await user.save();
    return { success: true, message: 'Skill added', results: user.skills };
  }

  async renameSkill(userId: string, oldSkill: string, newSkill: string) {
    const user = await this._getUser(userId);
    const index = this._findSkill(user.skills, oldSkill);
    if (index === -1)
      throw new NotFoundException(`Skill "${oldSkill}" not found`);
    const clash = this._findSkill(user.skills, newSkill);
    if (clash !== -1 && clash !== index)
      throw new ConflictException(`You already have the skill "${newSkill}"`);

    user.skills.splice(index, 1, newSkill);
    await user.save();
    return { success: true, message: 'Skill updated', results: user.skills };
  }

  async removeSkill(userId: string, skill: string) {
    const user = await this._getUser(userId);
    const index = this._findSkill(user.skills, skill);
    if (index === -1) throw new NotFoundException(`Skill "${skill}" not found`);

    user.skills.splice(index, 1);
    await user.save();
    return { success: true, message: 'Skill removed', results: user.skills };
  }

  private async _getUser(userId: string) {
    const user = await this._userModel.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  private _findSkill(skills: string[], skill: string) {
    const target = skill.trim().toLowerCase();
    return skills.findIndex((s) => s.trim().toLowerCase() === target);
  }

  // ---- Users management for the admin (UC-11) ----

  // Users table (UC-11): search, filter, sort and page, with jobs applied and courses taken.
  async findAllUsers(query: AdminQueryUsersDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const filter: Record<string, unknown> = { role: AccountRole.USER };
    if (query.status) filter.status = query.status;
    if (query.major) filter.major = new RegExp(`^${escapeRegex(query.major)}$`, 'i');
    if (query.search) {
      const pattern = new RegExp(escapeRegex(query.search), 'i');
      filter.$or = [
        { fullName: pattern },
        { email: pattern },
        { major: pattern },
        { jobTitle: pattern },
      ];
    }

    const [users, total] = await Promise.all([
      this._userModel
        .find(filter)
        .sort({ ...USER_SORTS[query.sort ?? 'newest'], _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select(LIST_FIELDS)
        .lean(),
      this._userModel.countDocuments(filter),
    ]);

    const ids = users.map((u) => u._id);
    const [applied, taken] = await Promise.all([
      this._countByField(this._applicationModel, 'applicant', { applicant: { $in: ids } }),
      this._countByField(this._enrollmentModel, 'user', {
        user: { $in: ids },
        status: { $in: TAKEN_STATUSES },
      }),
    ]);

    return {
      success: true,
      results: users.map((u) => ({
        ...u,
        appliedJobsCount: applied.get(String(u._id)) ?? 0,
        coursesCount: taken.get(String(u._id)) ?? 0,
      })),
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  // Majors for the filter dropdown. "computer science" and "Computer Science" are
  // listed once; the major filter ignores case, so either spelling finds both.
  async findUserMajors() {
    const majors: string[] = await this._userModel.distinct('major', {
      role: AccountRole.USER,
      major: { $nin: [null, ''] },
    });
    const unique = new Map<string, string>();
    for (const major of majors.map((m) => m.trim()).sort()) {
      const key = major.toLowerCase();
      if (major && !unique.has(key)) unique.set(key, major);
    }
    return {
      success: true,
      results: [...unique.values()].sort((a, b) => a.localeCompare(b)),
    };
  }

  // User details modal: profile, CV status, applications and courses by status.
  async findUserDetails(id: string) {
    const user = await this._getManagedUser(id, DETAIL_FIELDS);
    const [cv, applications, enrollments] = await Promise.all([
      this._cvModel.findOne({ user: user._id }).select('pdfUrl updatedAt').lean(),
      this._countByField(this._applicationModel, 'status', { applicant: user._id }),
      this._countByField(this._enrollmentModel, 'status', { user: user._id }),
    ]);

    const byStatus = <T extends string>(counts: Map<string, number>, keys: T[]) =>
      Object.fromEntries(keys.map((k) => [k, counts.get(k) ?? 0])) as Record<T, number>;
    const applicationCounts = byStatus(applications, Object.values(ApplicationStatus));
    const enrollmentCounts = byStatus(enrollments, Object.values(EnrollmentStatus));

    return {
      success: true,
      results: {
        ...user.toObject(),
        emailConfirmed: !!user.confirmEmailAt,
        cv: {
          status: !cv ? 'not-created' : cv.pdfUrl ? 'generated' : 'draft',
          pdfUrl: cv?.pdfUrl ?? null,
          updatedAt: (cv as { updatedAt?: Date } | null)?.updatedAt ?? null,
        },
        appliedJobsCount: Object.values(applicationCounts).reduce((a, b) => a + b, 0),
        applications: applicationCounts,
        coursesCount: TAKEN_STATUSES.reduce((n, s) => n + enrollmentCounts[s], 0),
        enrollments: enrollmentCounts,
      },
    };
  }

  // Suspend (paused) or activate. A paused user is blocked on their next request.
  async updateUserStatus(id: string, dto: UpdateUserStatusDto) {
    const user = await this._getManagedUser(id, LIST_FIELDS);
    user.status = dto.status;
    await user.save();
    return {
      success: true,
      message: `User is now ${dto.status}`,
      results: { _id: user._id, fullName: user.fullName, status: user.status },
    };
  }

  // Deletes the account and everything that belongs to it.
  async removeUser(id: string) {
    const user = await this._getManagedUser(id, 'fullName profileImagePublicId');
    const cv = await this._cvModel.findOne({ user: user._id }).select('pdfPublicId').lean();
    const conversationIds = await this._conversationModel.distinct('_id', { user: user._id });

    const [applications, enrollments, , , messages] = await Promise.all([
      this._applicationModel.deleteMany({ applicant: user._id }),
      this._enrollmentModel.deleteMany({ user: user._id }),
      this._cvModel.deleteOne({ user: user._id }),
      this._conversationModel.deleteMany({ _id: { $in: conversationIds } }),
      this._chatMessageModel.deleteMany({ user: user._id }),
    ]);
    await user.deleteOne();

    // Files on Cloudinary: a failure here must not undo the deletion.
    const files: Promise<void>[] = [];
    if (user.profileImagePublicId)
      files.push(this._cloudinaryService.deleteImage(user.profileImagePublicId));
    if (cv?.pdfPublicId) files.push(this._cloudinaryService.deletePDF(cv.pdfPublicId));
    for (const result of await Promise.allSettled(files)) {
      if (result.status === 'rejected')
        this._logger.warn(`Could not delete a file of user ${id}: ${result.reason}`);
    }

    return {
      success: true,
      message: 'User deleted',
      results: {
        _id: user._id,
        deleted: {
          applications: applications.deletedCount,
          enrollments: enrollments.deletedCount,
          cv: !!cv,
          conversations: conversationIds.length,
          messages: messages.deletedCount,
        },
      },
    };
  }

  // Only regular users are managed here: admin accounts are reported as not found.
  private async _getManagedUser(id: string, fields: string) {
    if (!isValidObjectId(id)) throw new NotFoundException('User not found');
    const user = await this._userModel
      .findOne({ _id: id, role: AccountRole.USER })
      .select(fields);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  private async _countByField(
    model: Model<any>,
    field: string,
    match: Record<string, unknown>,
  ): Promise<Map<string, number>> {
    const rows = await model.aggregate<CountRow>([
      { $match: match },
      { $group: { _id: `$${field}`, count: { $sum: 1 } } },
    ]);
    return new Map(rows.map((r) => [String(r._id), r.count]));
  }
}
