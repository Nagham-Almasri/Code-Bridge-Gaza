import { Controller, Get, Param, Query, Req, UseGuards } from '@nestjs/common';
import { JobsService } from './jobs.service.js';
import { JobRecommendationsService } from './job-recommendations.service.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { AccountRole } from '../../common/enums/index.js';
import { QueryJobsDto } from './dto/query-jobs.dto.js';
import { RecommendJobsDto } from './dto/recommend-jobs.dto.js';

@UseGuards(AuthGuard)
@Controller('jobs')
export class JobsController {
  constructor(
    private readonly _jobsService: JobsService,
    private readonly _jobRecommendationsService: JobRecommendationsService,
  ) {}
  @Get()
  findAll(@Query() query: QueryJobsDto) {
    return this._jobsService.findAll(query);
  }

  // Declared before ':id' so "recommended" is not read as a job id.
  @Get('recommended')
  @UseGuards(RolesGuard)
  @Roles(AccountRole.USER)
  recommended(@Req() req: any, @Query() query: RecommendJobsDto) {
    return this._jobRecommendationsService.recommend(req.account, query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this._jobsService.findOne(id);
  }
}
