import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolePermissionsService } from './role-permissions.service';
import { CreateRolePermissionDto } from './dto';
import { CreateRolePermissionDocs } from './role-permissions.controller.docs';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@ApiTags('Role Permissions')
@Controller('role-permissions')
export class RolePermissionsController {
  constructor(
    private readonly rolePermissionsService: RolePermissionsService
  ) {}

  /**
   * Create role permissions
   *
   * @body request object
   * @return
   */
  @Post('create')
  @ApiOperation(CreateRolePermissionDocs.operation)
  @ApiBody(CreateRolePermissionDocs.body)
  @ApiResponse(CreateRolePermissionDocs.responses.success)
  @ApiResponse(CreateRolePermissionDocs.responses.validationError)
  @ApiResponse(CreateRolePermissionDocs.responses.notFound)
  @ApiResponse(CreateRolePermissionDocs.responses.unauthorized)
  @ApiResponse(CreateRolePermissionDocs.responses.forbidden)
  @ApiResponse(CreateRolePermissionDocs.responses.serverError)
  async create(@Body() payload: CreateRolePermissionDto): Promise<object> {
    return await this.rolePermissionsService.create(payload);
  }
}
