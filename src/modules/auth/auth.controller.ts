import {
  Controller,
  Body,
  Post,
  Get,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { RequestWithMetaInfo } from '../../middleware';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { JwtAuthGuard } from './jwt-auth.guard';
import { AuthService } from './auth.service';
import { AuthUser, Token, User } from '../../core/decorators';
import {
  ChangePasswordDto,
  CheckForgotPasswordSecurityKeyDto,
  ForgotPasswordDto,
  LoginDto,
  ResetPasswordDto,
} from './dto';
import { responseMessage } from './auth-response';
import {
  LoginDocs,
  LogoutDocs,
  ValidateTokenDocs,
  ChangePasswordDocs,
  ForgotPasswordDocs,
  ResetPasswordDocs,
  CheckForgotPasswordSecurityKeyDocs,
} from './auth.controller.docs';

@Controller('auth')
@ApiTags('Auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @ApiOperation(LoginDocs.operation)
  @ApiBody(LoginDocs.body)
  @ApiResponse(LoginDocs.responses.success)
  @ApiResponse(LoginDocs.responses.invalidCredentials)
  @ApiResponse(LoginDocs.responses.userNotFound)
  @ApiResponse(LoginDocs.responses.passwordExpired)
  async login(
    @Body() loginDto: LoginDto,
    @Req() req: RequestWithMetaInfo
  ): Promise<object> {
    return await this.authService.login(loginDto, req.metaInfo);
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  @ApiBearerAuth('access-token')
  @ApiOperation(LogoutDocs.operation)
  @ApiResponse(LogoutDocs.responses.success)
  @ApiResponse(LogoutDocs.responses.unauthorized)
  @ApiResponse(LogoutDocs.responses.notFound)
  async logout(
    @User() user: AuthUser,
    @Token() token: string
  ): Promise<object> {
    return await this.authService.logout(user.userId, token);
  }

  @UseGuards(JwtAuthGuard)
  @Get('validate-token')
  @ApiBearerAuth('access-token')
  @ApiOperation(ValidateTokenDocs.operation)
  @ApiResponse(ValidateTokenDocs.responses.success)
  @ApiResponse(ValidateTokenDocs.responses.unauthorized)
  async validateToken(@User() user: AuthUser): Promise<object> {
    return {
      message: responseMessage.validateUser.success,
      auth: user,
    };
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @Post('change-password')
  @ApiOperation(ChangePasswordDocs.operation)
  @ApiBody(ChangePasswordDocs.body)
  @ApiResponse(ChangePasswordDocs.responses.success)
  @ApiResponse(ChangePasswordDocs.responses.validationError)
  @ApiResponse(ChangePasswordDocs.responses.unauthorized)
  @ApiResponse(ChangePasswordDocs.responses.forbidden)
  @ApiResponse(ChangePasswordDocs.responses.notFound)
  @ApiResponse(ChangePasswordDocs.responses.conflict)
  @ApiResponse(ChangePasswordDocs.responses.serverError)
  async changePassword(
    @Body() changePasswordDto: ChangePasswordDto
  ): Promise<object> {
    return await this.authService.changePassword(changePasswordDto);
  }

  @Post('forgot-password')
  @ApiOperation(ForgotPasswordDocs.operation)
  @ApiBody(ForgotPasswordDocs.body)
  @ApiResponse(ForgotPasswordDocs.responses.success)
  @ApiResponse(ForgotPasswordDocs.responses.validationError)
  @ApiResponse(ForgotPasswordDocs.responses.userNotFound)
  @ApiResponse(ForgotPasswordDocs.responses.serverError)
  async forgotPassword(
    @Body() forgotPasswordDto: ForgotPasswordDto
  ): Promise<object> {
    return await this.authService.forgotPassword(forgotPasswordDto);
  }

  @Get('check-forgot-password-security-key')
  @ApiOperation(CheckForgotPasswordSecurityKeyDocs.operation)
  @ApiQuery(CheckForgotPasswordSecurityKeyDocs.query)
  @ApiResponse(CheckForgotPasswordSecurityKeyDocs.responses.success)
  @ApiResponse(CheckForgotPasswordSecurityKeyDocs.responses.invalid)
  @ApiResponse(CheckForgotPasswordSecurityKeyDocs.responses.expired)
  @ApiResponse(CheckForgotPasswordSecurityKeyDocs.responses.validationError)
  async checkForgotPasswordSecurityKey(
    @Query() dto: CheckForgotPasswordSecurityKeyDto
  ): Promise<object> {
    return await this.authService.checkForgotPasswordSecurityKey(dto);
  }

  @Post('reset-password')
  @ApiOperation(ResetPasswordDocs.operation)
  @ApiBody(ResetPasswordDocs.body)
  @ApiResponse(ResetPasswordDocs.responses.success)
  @ApiResponse(ResetPasswordDocs.responses.validationError)
  @ApiResponse(ResetPasswordDocs.responses.invalidSecurityKey)
  @ApiResponse(ResetPasswordDocs.responses.userNotFound)
  @ApiResponse(ResetPasswordDocs.responses.serverError)
  async resetPassword(
    @Body() resetPasswordDto: ResetPasswordDto
  ): Promise<object> {
    return await this.authService.resetPassword(resetPasswordDto);
  }
}
