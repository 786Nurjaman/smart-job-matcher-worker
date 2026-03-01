import {
  Injectable,
  Inject,
  ConflictException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { Op } from 'sequelize';
import { REPOSITORY } from '../../core/constants';
import { ResponseHelper } from '../../core/helpers';
import type { ProjectModule } from '../../core/database/entities';
import { CreateProjectModuleDto } from './dto';

import { responseMessage } from './project-modules-response';

@Injectable()
export class ProjectModulesService {
  constructor(
    @Inject(REPOSITORY.PROJECT_MODULE)
    private readonly projectModuleRepository: typeof ProjectModule
  ) {}

  async create(payload: CreateProjectModuleDto): Promise<object> {
    try {
      // Check if parent module exists (if parent_id is provided)
      if (payload.parent_id) {
        const parentModule = await this.projectModuleRepository.findOne({
          where: {
            id: payload.parent_id,
            deleted_at: null,
          },
          attributes: ['id'],
        });

        if (!parentModule) {
          throw new NotFoundException(responseMessage.create.parentNotFound);
        }
      }

      // Check if project module with same name already exists
      const whereClause: any = {
        name: payload.name,
        deleted_at: null,
      };

      if (payload.parent_id) {
        whereClause.parent_id = payload.parent_id;
      } else {
        whereClause.parent_id = { [Op.is]: null };
      }

      const alreadyCreated = await this.projectModuleRepository.findOne({
        where: whereClause,
        attributes: ['id', 'name'],
      });

      if (alreadyCreated) {
        throw new ConflictException(responseMessage.create.alreadyExists);
      }

      const createdProjectModule = await this.projectModuleRepository.create({
        name: payload.name,
        ...(payload.parent_id ? { parent_id: payload.parent_id } : {}),
      });

      if (!createdProjectModule) {
        throw new BadRequestException(responseMessage.create.unableToCreate);
      }

      return {
        message: responseMessage.create.success,
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }
}
