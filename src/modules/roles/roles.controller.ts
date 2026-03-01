import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBody,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto';
import { CreateRoleDocs } from './roles.controller.docs';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@ApiTags('Roles')
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  /**
   * Create role
   *
   * @body request object
   * @return
   */
  @Post('create')
  @ApiOperation(CreateRoleDocs.operation)
  @ApiBody(CreateRoleDocs.body)
  @ApiResponse(CreateRoleDocs.responses.success)
  @ApiResponse(CreateRoleDocs.responses.validationError)
  @ApiResponse(CreateRoleDocs.responses.conflict)
  @ApiResponse(CreateRoleDocs.responses.unauthorized)
  @ApiResponse(CreateRoleDocs.responses.forbidden)
  @ApiResponse(CreateRoleDocs.responses.serverError)
  async create(@Body() payload: CreateRoleDto): Promise<object> {
    return await this.rolesService.create(payload);
  }
}
