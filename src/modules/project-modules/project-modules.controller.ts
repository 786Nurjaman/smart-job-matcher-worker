import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProjectModulesService } from './project-modules.service';
import { CreateProjectModuleDto } from './dto';
import { CreateProjectModuleDocs } from './project-modules.controller.docs';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@ApiTags('Project Modules')
@Controller('project-modules')
export class ProjectModulesController {
  constructor(private readonly projectModulesService: ProjectModulesService) {}

  /**
   * Create project module
   *
   * @body request object
   * @return
   */
  @Post('create')
  @ApiOperation(CreateProjectModuleDocs.operation)
  @ApiBody(CreateProjectModuleDocs.body)
  @ApiResponse(CreateProjectModuleDocs.responses.success)
  @ApiResponse(CreateProjectModuleDocs.responses.validationError)
  @ApiResponse(CreateProjectModuleDocs.responses.notFound)
  @ApiResponse(CreateProjectModuleDocs.responses.conflict)
  @ApiResponse(CreateProjectModuleDocs.responses.unauthorized)
  @ApiResponse(CreateProjectModuleDocs.responses.forbidden)
  @ApiResponse(CreateProjectModuleDocs.responses.serverError)
  async create(@Body() payload: CreateProjectModuleDto): Promise<object> {
    return await this.projectModulesService.create(payload);
  }
}
