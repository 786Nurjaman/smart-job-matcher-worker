import {
  Injectable,
  Inject,
  ConflictException,
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Op } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import * as bcrypt from 'bcrypt';
import { REPOSITORY, ROLE, NUMBERS } from '../../core/constants';
import { ResponseHelper, CommonHelper } from '../../core/helpers';
import type { Users, AuthenticationToken } from '../../core/database/entities';
import { AuthUser } from '../../core/decorators';
import { CreateUserDto } from './dto';
import type { UpdateUserDto } from './dto';

import { responseMessage } from './users-response';

@Injectable()
export class UsersService {
  constructor(
    @Inject(REPOSITORY.USER)
    private readonly userRepository: typeof Users,
    @Inject(REPOSITORY.AUTH_TOKEN)
    private readonly authTokenRepository: typeof AuthenticationToken,
    @Inject('SEQUELIZE')
    private sequelize: Sequelize
  ) {}

  async create(payload: CreateUserDto): Promise<object> {
    const transaction = await this.sequelize.transaction();
    try {
      // hash the password if it is provided
      if (payload.password) {
        payload.password = await bcrypt.hash(payload.password, NUMBERS.TWELVE);
      }

      const alreadyCreated = await this.userRepository.findOne({
        where: {
          [Op.or]: [
            { email: { [Op.iLike]: payload.email } },
            ...(payload.phone ? [{ phone: payload.phone }] : []),
          ],
        },
        attributes: ['id', 'email', 'phone', 'password'],
      });

      if (alreadyCreated) {
        throw new ConflictException(responseMessage.create.alreadyRegistered);
      }

      const createdUser = await this.userRepository.create(
        {
          first_name: payload.first_name,
          last_name: payload.last_name,
          email: payload.email,
          ...(payload.phone ? { phone: payload.phone } : {}),
          ...(payload.password ? { password: payload.password } : {}),
          role_id: payload.role_id,
        },
        { transaction }
      );

      if (!createdUser) {
        throw new BadRequestException(responseMessage.create.unableToCreate);
      }

      // commit the transaction
      await transaction.commit();

      return {
        message: responseMessage.create.success,
      };
    } catch (error) {
      if (transaction) {
        await transaction.rollback();
      }
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }

  async profile(user: AuthUser): Promise<object> {
    try {
      const userObject = await this.userRepository.findOne({
        where: { id: user.userId },
        attributes: [
          'id',
          'first_name',
          'last_name',
          'email',
          'phone',
          'profile_image',
          'role_id',
        ],
        include:[
          {
            association: 'role',
            attributes: ['id', 'name', 'slug'],
          },
        ],
        raw: true,
      });

      if (!userObject) {
        throw new NotFoundException(responseMessage.profile.notFound);
      }

      return {
        message: responseMessage.profile.success,
        profile: {
          ...userObject,
        },
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }

  async updateProfile(user: AuthUser, payload: UpdateUserDto): Promise<object> {
    try {
      const userExists = await this.userRepository.findOne({
        attributes: ['id'],
        where: { id: user.userId },
      });

      if (!userExists) {
        throw new NotFoundException(responseMessage.updateProfile.notFound);
      }

      const checkExist = await this.userRepository.findOne({
        where: {
          id: { [Op.ne]: user.userId },
          [Op.or]: [
            { email: { [Op.iLike]: payload.email } },
            ...(payload.phone ? [{ phone: payload.phone }] : []),
          ],
        },
        attributes: ['id'],
      });
      if (checkExist) {
        throw new ConflictException(
          responseMessage.updateProfile?.alreadyExists
        );
      }

      const updateData: Record<string, any> = {
        ...(payload.first_name && { first_name: payload.first_name }),
        ...(payload.last_name && { last_name: payload.last_name }),
        ...(payload.phone && { phone: payload.phone }),
        ...(payload.profile_image && { profile_image: payload.profile_image }),
        email: payload.email,
      };

      await this.userRepository.update(updateData, {
        where: { id: user.userId },
      });

      return {
        message: responseMessage.updateProfile?.success,
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }

  async getUserFromToken(token: string): Promise<AuthenticationToken> {
    try {
      const authToken = await this.validateToken(token);

      if (!authToken) {
        throw new UnauthorizedException(
          responseMessage.validateAuthToken.invalidToken
        );
      }

      // Async update (no await — non-blocking) to avoid blocking the request
      void this.updateTokenLastAccessedAsync(authToken);

      return authToken;
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }

  private async validateToken(
    token: string
  ): Promise<AuthenticationToken | null> {
    return this.authTokenRepository.findOne({
      attributes: ['id', 'user_id'],
      where: { token, logout_at: { [Op.is]: null } },
      raw: true,
    });
  }

  private async updateTokenLastAccessedAsync(
    authToken: AuthenticationToken
  ): Promise<void> {
    // Fire-and-forget (don't await in the caller)
    setImmediate(async () => {
      try {
        await this.authTokenRepository.update(
          { last_accessed_at: new Date() },
          { where: { id: authToken.id } }
        );
      } catch (err) {
        console.error('Failed to update last_accessed_at', err);
      }
    });
  }

  async update(
    id: number,
    user: AuthUser,
    payload: UpdateUserDto
  ): Promise<object> {
    try {
      const userExists = await this.userRepository.findOne({
        attributes: ['id', 'role_id'],
        where: { id }
      });

      if (!userExists) {
        throw new NotFoundException(responseMessage.update.notFound);
      }

      const checkExist = await this.userRepository.findOne({
        where: {
          id: { [Op.ne]: id },
          [Op.or]: [
            { email: { [Op.iLike]: payload.email } },
            ...(payload.phone ? [{ phone: payload.phone }] : []),
          ],
        },
        attributes: ['id'],
      });
      if (checkExist) {
        throw new ConflictException(responseMessage.update?.alreadyExists);
      }

      const updateData: Record<string, any> = {
        first_name: payload.first_name,
        last_name: payload.last_name,
        phone: payload.phone,
        profile_image: payload.profile_image,
        email: payload.email,
      };

      await this.userRepository.update(updateData, {
        where: { id: id },
      });

      return {
        message: responseMessage.update?.success,
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }

  async delete(id: number, user: AuthUser): Promise<object> {
    try {
      const userExists = await this.userRepository.findOne({
        attributes: ['id', 'role_id', 'deleted_at'],
        where: { id },
        include: [
          {
            association: 'role',
            attributes: ['slug'],
          },
        ],
        paranoid: false,
      });

      if (!userExists) {
        throw new NotFoundException(responseMessage.delete.notFound);
      }

      if (userExists.role.slug == ROLE.OWNER || userExists.role.slug == ROLE.ADMIN) {
        throw new UnauthorizedException(responseMessage.update?.notPermitted);
      }

      if (userExists.deleted_at) {
        throw new ConflictException(responseMessage.delete?.alreadyDeleted);
      }

      await this.userRepository.update(
        { deleted_at:  Date() },
        { where: { id } }
      );

      await this.authTokenRepository.update(
        { logout_at: new Date() },
        { where: { user_id: id, logout_at: null } }
      );

      return {
        message: responseMessage.delete?.success,
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }
}
