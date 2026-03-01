import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Put,
  Delete,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto';
import {
  CreateUserDocs,
  ProfileDocs,
  UpdateUserDocs,
  DeleteUserDocs,
  UpdateProfileDocs,
} from './users.controller.docs';
import { AuthUser, User } from '../../core/decorators';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
    Create user
   *
   * @body request object
   * @return
   */
  @Post('create')
  @ApiOperation(CreateUserDocs.operation)
  @ApiBody(CreateUserDocs.body)
  @ApiResponse(CreateUserDocs.responses.success)
  @ApiResponse(CreateUserDocs.responses.validationError)
  @ApiResponse(CreateUserDocs.responses.conflict)
  @ApiResponse(CreateUserDocs.responses.unauthorized)
  @ApiResponse(CreateUserDocs.responses.forbidden)
  @ApiResponse(CreateUserDocs.responses.serverError)
  async create(@Body() payload: CreateUserDto): Promise<object> {
    return await this.usersService.create(payload);
  }

  /**
   * Get user profile
   *
   * @return user profile details
   */
  @Get('profile')
  @ApiOperation(ProfileDocs.operation)
  @ApiResponse(ProfileDocs.responses.success)
  @ApiResponse(ProfileDocs.responses.notFound)
  @ApiResponse(ProfileDocs.responses.unauthorized)
  @ApiResponse(ProfileDocs.responses.serverError)
  profile(@User() user: AuthUser): Promise<object> {
    return this.usersService.profile(user);
  }

  @Put('profile')
  @ApiOperation(UpdateProfileDocs.operation)
  @ApiBody(UpdateProfileDocs.body)
  @ApiResponse(UpdateProfileDocs.responses.success)
  @ApiResponse(UpdateProfileDocs.responses.validationError)
  @ApiResponse(UpdateProfileDocs.responses.notFound)
  @ApiResponse(UpdateProfileDocs.responses.unauthorized)
  @ApiResponse(UpdateProfileDocs.responses.serverError)
  async updateProfile(
    @User() user: AuthUser,
    @Body() payload: UpdateUserDto
  ): Promise<object> {
    return await this.usersService.updateProfile(user, payload);
  }

  /**
   * Update user
   *
   * @param id user id
   * @body update request object
   * @return success message
   */
  @Put('update/:id')
  @ApiParam(UpdateUserDocs.param)
  @ApiOperation(UpdateUserDocs.operation)
  @ApiBody(UpdateUserDocs.body)
  @ApiResponse(UpdateUserDocs.responses.success)
  @ApiResponse(UpdateUserDocs.responses.validationError)
  @ApiResponse(UpdateUserDocs.responses.notFound)
  @ApiResponse(UpdateUserDocs.responses.unauthorized)
  @ApiResponse(UpdateUserDocs.responses.forbidden)
  @ApiResponse(UpdateUserDocs.responses.serverError)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @User() user: AuthUser,
    @Body() payload: UpdateUserDto
  ): Promise<object> {
    return await this.usersService.update(id, user, payload);
  }

  /**
   * Delete user (soft delete)
   *
   * @param id user id
   * @return success message
   */
  @Delete('delete/:id')
  @ApiParam(DeleteUserDocs.param)
  @ApiOperation(DeleteUserDocs.operation)
  @ApiResponse(DeleteUserDocs.responses.success)
  @ApiResponse(DeleteUserDocs.responses.validationError)
  @ApiResponse(DeleteUserDocs.responses.notFound)
  @ApiResponse(DeleteUserDocs.responses.conflict)
  @ApiResponse(DeleteUserDocs.responses.unauthorized)
  @ApiResponse(DeleteUserDocs.responses.forbidden)
  @ApiResponse(DeleteUserDocs.responses.serverError)
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @User() user: AuthUser
  ): Promise<object> {
    return await this.usersService.delete(id, user);
  }
}
