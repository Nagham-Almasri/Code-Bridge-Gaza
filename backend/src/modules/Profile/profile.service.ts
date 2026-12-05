import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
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
import { EnrollmentStatus } from '../../common/enums/index.js';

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
  ) {}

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
}
