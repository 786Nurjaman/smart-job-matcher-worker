import { Controller, Get, Query, UseGuards, Res } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Response } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ActivitiesService } from './activities.service';
import {
  ListActivitiesDocs,
  ExportActivitiesDocs,
} from './activities.controller.docs';
import { ExportActivitiesDto, ListActivitiesDto } from './dto';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@ApiTags('Activities')
@Controller('activities')
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Get()
  @ApiOperation(ListActivitiesDocs.operation)
  @ApiQuery(ListActivitiesDocs.queryParams.page)
  @ApiQuery(ListActivitiesDocs.queryParams.limit)
  @ApiQuery(ListActivitiesDocs.queryParams.user_id)
  @ApiQuery(ListActivitiesDocs.queryParams.action)
  @ApiQuery(ListActivitiesDocs.queryParams.first_name)
  @ApiQuery(ListActivitiesDocs.queryParams.last_name)
  @ApiQuery(ListActivitiesDocs.queryParams.role)
  @ApiQuery(ListActivitiesDocs.queryParams.country)
  @ApiQuery(ListActivitiesDocs.queryParams.previous_value)
  @ApiQuery(ListActivitiesDocs.queryParams.field_name)
  @ApiQuery(ListActivitiesDocs.queryParams.current_value)
  @ApiQuery(ListActivitiesDocs.queryParams.from_date)
  @ApiQuery(ListActivitiesDocs.queryParams.to_date)
  @ApiQuery(ListActivitiesDocs.queryParams.sort)
  @ApiQuery(ListActivitiesDocs.queryParams.search)
  @ApiResponse(ListActivitiesDocs.responses.success)
  @ApiResponse(ListActivitiesDocs.responses.unauthorized)
  @ApiResponse(ListActivitiesDocs.responses.serverError)
  async findAll(@Query() query: ListActivitiesDto): Promise<object> {
    return await this.activitiesService.findAll(query);
  }

  /**
   * Export activities to CSV, Excel, or PDF
   */
  @Get('export')
  @ApiOperation(ExportActivitiesDocs.operation)
  @ApiQuery(ExportActivitiesDocs.queryParams.type)
  @ApiQuery(ExportActivitiesDocs.queryParams.user_id)
  @ApiQuery(ExportActivitiesDocs.queryParams.action)
  @ApiResponse(ExportActivitiesDocs.responses.success)
  @ApiResponse(ExportActivitiesDocs.responses.badRequest)
  @ApiResponse(ExportActivitiesDocs.responses.unauthorized)
  @ApiResponse(ExportActivitiesDocs.responses.serverError)
  async export(
    @Query() query: ExportActivitiesDto,
    @Res() res: Response
  ): Promise<void> {
    return this.activitiesService.exportActivities(query, res);
  }
}
