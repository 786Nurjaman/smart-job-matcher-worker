import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsService } from './permissions.service';
import { CreatePermissionDto } from './dto';
import { CreatePermissionDocs } from './permissions.controller.docs';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@ApiTags('Permissions')
@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  /**
   * Create permission
   *
   * @body request object
   * @return
   */
  @Post('create')
  @ApiOperation(CreatePermissionDocs.operation)
  @ApiBody(CreatePermissionDocs.body)
  @ApiResponse(CreatePermissionDocs.responses.success)
  @ApiResponse(CreatePermissionDocs.responses.validationError)
  @ApiResponse(CreatePermissionDocs.responses.notFound)
  @ApiResponse(CreatePermissionDocs.responses.conflict)
  @ApiResponse(CreatePermissionDocs.responses.unauthorized)
  @ApiResponse(CreatePermissionDocs.responses.forbidden)
  @ApiResponse(CreatePermissionDocs.responses.serverError)
  async create(@Body() payload: CreatePermissionDto): Promise<object> {
    return await this.permissionsService.create(payload);
  }
}
