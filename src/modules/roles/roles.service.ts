import {
  Injectable,
  Inject,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';
import { REPOSITORY } from '../../core/constants';
import { ResponseHelper, CommonHelper } from '../../core/helpers';
import type { Role } from '../../core/database/entities';
import { CreateRoleDto } from './dto';

import { responseMessage } from './roles-response';

@Injectable()
export class RolesService {
  constructor(
    @Inject(REPOSITORY.ROLE)
    private readonly roleRepository: typeof Role,
    @Inject('SEQUELIZE')
    private sequelize: Sequelize
  ) {}

  async create(payload: CreateRoleDto): Promise<object> {
    const transaction = await this.sequelize.transaction();
    try {
      const alreadyCreated = await this.roleRepository.findOne({
        where: {
          slug: CommonHelper.slugify(payload.name, { lowercase: true }),
          ...(payload.practice_id ? { practice_id: payload.practice_id } : {}),
          deleted_at: null,
        },
        attributes: ['id', 'name'],
      });

      if (alreadyCreated) {
        throw new ConflictException(responseMessage.create.alreadyExists);
      }

      const createdRole = await this.roleRepository.create(
        {
          name: payload.name,
          slug: CommonHelper.slugify(payload.name, { lowercase: true }),
          ...(payload.description ? { description: payload.description } : {}),
          ...(payload.practice_id ? { practice_id: payload.practice_id } : {}),
        },
        { transaction }
      );

      if (!createdRole) {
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
}
