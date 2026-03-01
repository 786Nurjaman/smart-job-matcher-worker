import {
  Inject,
  Injectable,
  NotAcceptableException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Sequelize } from 'sequelize-typescript';
import * as bcrypt from 'bcrypt';
import * as moment from 'moment';
import { Op } from 'sequelize';
import { REPOSITORY, ROLE } from '../../core/constants';
import type {
  ChangePasswordDto,
  CheckForgotPasswordSecurityKeyDto,
  ForgotPasswordDto,
  LoginDto,
  ResetPasswordDto,
} from './dto';
import type {
  FailedLoginHistory,
  AuthenticationToken,
} from '../../core/database/entities';
import { Users } from '../../core/database/entities';
import { ResponseHelper, getCountryFromIp } from '../../core/helpers';
import type { IRequestMetaInfo } from '../../middleware';
import { ActivitiesService } from '../activities/activities.service';
import { responseMessage } from './auth-response';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private readonly activitiesService: ActivitiesService,
    @Inject(REPOSITORY.AUTH_TOKEN)
    private readonly authTokenRepository: typeof AuthenticationToken,
    @Inject(REPOSITORY.USER)
    private readonly userRepository: typeof Users,
    @Inject(REPOSITORY.FAILED_LOGIN_HISTORY)
    private readonly failedLoginHistoryRepository: typeof FailedLoginHistory
  ) {}

  async validateUser(
    email: string,
    pass: string,
    ip: string = null
  ): Promise<Users> {
    try {
      const user = await this.userRepository.findOne({
        where: { email },
        attributes: ['id', 'email', 'phone', 'password'],
      });

      if (!user) {
        throw new NotFoundException(responseMessage.validateUser.notFound);
      }

      const passwordValid = await bcrypt.compare(pass, user.password);
      if (!passwordValid) {
        await this.failedLoginHistoryRepository.create({
          user_id: user.id,
          device_ip: ip,
          created_at: moment().utc().format('YYYY-MM-DD HH:mm:ss'),
        });

        throw new NotAcceptableException(
          responseMessage.validateUser.invalidCredentials
        );
      }
      return user;
    } catch (error) {
      // Handle errors using a centralized error handler
      ResponseHelper.throwError(error);
    }
  }

  async login(
    loginUserDto: LoginDto,
    metaInfo?: IRequestMetaInfo
  ): Promise<object> {
    try {
      const userDetails = await this.userRepository.findOne({
        where: {
          [Op.and]: [
            Sequelize.where(
              Sequelize.fn('lower', Sequelize.col('email')),
              Sequelize.fn('lower', loginUserDto.email.toLowerCase())
            ),
          ],
        },
        attributes: [
          'id',
          'email',
          'phone',
          'password',
          'role_id',
          'status',
          'first_name',
          'last_name',
          'country_code',
        ],
        // also fetch the role details to check if the user is admin or not
        include: [
          {
            association: 'role',
            attributes: ['slug'],
          },
        ],
      });

      if (!userDetails) {
        throw new NotFoundException(responseMessage.login.notFound);
      }
console.log(userDetails.role.slug)
      if (![ROLE.ADMIN, ROLE.STAFF, ROLE.OWNER].includes(userDetails.role.slug)) {
        throw new NotAcceptableException(responseMessage.login.superAdminOnly);
      }

      const passwordValid = await bcrypt.compare(
        loginUserDto.password,
        userDetails.password
      );

      if (!passwordValid) {
        await this.failedLoginHistoryRepository.create({
          user_id: userDetails.id,
          device_ip: loginUserDto.ip ?? null,
          created_at: moment().utc().format('YYYY-MM-DD HH:mm:ss'),
        });

        throw new NotAcceptableException(
          responseMessage.login.invalidCredentials
        );
      }

      const payload = {
        email: userDetails.email,
        sub: userDetails.id,
        phone: userDetails.phone ?? null,
        role: userDetails.role,
      };
      const accessToken = this.jwtService.sign(payload);
      const encryptedToken = accessToken;

      await this.authTokenRepository.create({
        user_id: userDetails.id,
        token: encryptedToken,
        user_type: userDetails.role.slug,
        last_accessed_at: new Date(),
        device_ip: metaInfo?.ip ?? loginUserDto.ip ?? null,
      });

      const ip = metaInfo?.ip ?? loginUserDto.ip;
      const countryFromIp = getCountryFromIp(ip) ?? undefined;
      await this.activitiesService.logLogin({
        user_id: userDetails.id,
        first_name: userDetails.first_name,
        last_name: userDetails.last_name,
        role: userDetails.role.slug,
        country: countryFromIp,
        loginMeta: metaInfo
          ? {
              ip: metaInfo.ip,
              userAgent: metaInfo.userAgent,
              hostName: metaInfo.hostname,
              platform: metaInfo.platform,
            }
          : { country: countryFromIp },
      });

      return {
        message: responseMessage.login.success,
        access_token: encryptedToken,
      };
    } catch (error) {
      // Handle errors using a centralized error handler
      ResponseHelper.throwError(error);
    }
  }

  async logout(userId: number, token: string): Promise<object> {
    try {
      // Find the auth token for the given user and token
      const authToken = await this.authTokenRepository.findOne({
        attributes: ['id'],
        where: {
          user_id: userId,
          token: token,
          logout_at: { [Op.is]: null },
        },
        raw: true,
      });
      // If the auth token is not found, throw a NotFoundException
      if (!authToken) {
        throw new NotFoundException(responseMessage.logout.notFound);
      }
      // Update the logout_at field to the current date and time for the given token
      await this.authTokenRepository.update(
        { logout_at: new Date() },
        { where: { id: authToken.id } }
      );
      return { message: responseMessage.logout.success };
    } catch (error) {
      // Handle errors using a centralized error handler
      ResponseHelper.throwError(error);
    }
  }

  async changePassword(userPasswordData: ChangePasswordDto): Promise<object> {
    try {
      const userDetails = await this.userRepository.findOne({
        attributes: ['id', 'password'],
        where: { id: userPasswordData.id },
      });

      if (!userDetails) {
        throw new NotFoundException(responseMessage.changePassword.notFound);
      }

      const passwordValid = await bcrypt.compare(
        userPasswordData.current_password,
        userDetails.password
      );

      if (!passwordValid) {
        throw new NotAcceptableException(
          responseMessage.changePassword.invalidPassword
        );
      }

      const passwordHash = await bcrypt.hash(userPasswordData.password, 12);
      await this.userRepository.update(
        { password: passwordHash },
        { where: { id: userDetails.id } }
      );

      return {
        message: responseMessage.changePassword.success,
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto): Promise<object> {
    try {
      const user = await this.userRepository.findOne({
        attributes: ['id', 'email', 'first_name', 'role_id'],
        where: {
          [Op.and]: [
            Sequelize.where(
              Sequelize.fn('lower', Sequelize.col('email')),
              Sequelize.fn('lower', forgotPasswordDto.email.toLowerCase())
            ),
          ],
        },
        include: [
          {
            association: 'role',
            attributes: ['slug'],
          },
        ],
      });

      // check if the user is found
      if (!user) {
        throw new NotFoundException(responseMessage.forgotPassword.notFound);
      }

      if (![ROLE.ADMIN, ROLE.STAFF, ROLE.OWNER].includes(user.role.slug)) {
        throw new NotAcceptableException(
          responseMessage.forgotPassword.ownerOnly
        );
      }

      const currentTimestamp = moment();
      // set the security key for the email
      const param = `${user.email}|||${currentTimestamp}|||RESET_PASSWORD`;
      const securityKey = Buffer.from(param).toString('base64');

      // update the password_verification_code for the user
      await this.userRepository.update(
        { password_verification_code: securityKey },
        {
          where: { id: user.id },
        }
      );

      return {
        message: responseMessage.forgotPassword.success,
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }

  async checkForgotPasswordSecurityKey(
    dto: CheckForgotPasswordSecurityKeyDto
  ): Promise<object> {
    try {
      const user = await this.userRepository.findOne({
        attributes: ['id'],
        where: { password_verification_code: dto.security_key },
      });

      if (!user) {
        throw new NotFoundException(
          responseMessage.checkForgotPasswordSecurityKey.invalid
        );
      }

      try {
        const decodedKey = Buffer.from(dto.security_key, 'base64').toString(
          'utf-8'
        );
        const parts = decodedKey.split('|||');

        if (parts.length >= 2) {
          const timestampStr = parts[1];
          const keyTimestamp = moment(timestampStr);

          if (!keyTimestamp.isValid()) {
            throw new NotFoundException(
              responseMessage.checkForgotPasswordSecurityKey.invalid
            );
          }

          const hoursDiff = moment().diff(keyTimestamp, 'hours');
          if (hoursDiff >= 24) {
            throw new NotAcceptableException(
              responseMessage.checkForgotPasswordSecurityKey.expired
            );
          }
        } else {
          throw new NotFoundException(
            responseMessage.checkForgotPasswordSecurityKey.invalid
          );
        }
      } catch (err) {
        if (err instanceof NotAcceptableException) {
          throw err;
        }
        throw new NotFoundException(
          responseMessage.checkForgotPasswordSecurityKey.invalid
        );
      }

      return {
        message: responseMessage.checkForgotPasswordSecurityKey.success,
      };
    } catch (error) {
      ResponseHelper.throwError(error);
    }
  }

  async resetPassword(resetPasswordData: ResetPasswordDto): Promise<object> {
    try {
      const userDetails = await this.userRepository.findOne({
        attributes: ['id', 'password'],
        where: { password_verification_code: resetPasswordData.security_key },
      });

      if (!userDetails) {
        throw new NotFoundException(responseMessage.resetPassword.notFound);
      }

      // Decode the security_key to extract the timestamp
      try {
        const decodedKey = Buffer.from(
          resetPasswordData.security_key,
          'base64'
        ).toString('utf-8');
        const parts = decodedKey.split('|||');

        if (parts.length >= 2) {
          const timestampStr = parts[1];
          const keyTimestamp = moment(timestampStr);

          // Validate that the timestamp is valid
          if (!keyTimestamp.isValid()) {
            throw new NotFoundException(responseMessage.resetPassword.notFound);
          }

          // Check if the security_key is older than 24 hours
          const hoursDiff = moment().diff(keyTimestamp, 'hours');
          if (hoursDiff >= 24) {
            throw new NotAcceptableException(
              responseMessage.resetPassword.expired
            );
          }
        }
      } catch (decodeError) {
        // If decoding fails or it's a NotAcceptableException (expired), re-throw it
        if (decodeError instanceof NotAcceptableException) {
          throw decodeError;
        }
        // Otherwise, treat it as invalid security key
        throw new NotFoundException(responseMessage.resetPassword.notFound);
      }
      const passwordValid = await bcrypt.compare(
        resetPasswordData.password,
        userDetails.password
      );
      if (passwordValid) {
        throw new NotAcceptableException(
          responseMessage.resetPassword.samePassword
        );
      }
      const passwordHash = await bcrypt.hash(resetPasswordData.password, 12);
      await this.userRepository.update(
        { password: passwordHash },
        { where: { id: userDetails.id } }
      );

      return {
        message: responseMessage.resetPassword.success,
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }
}
