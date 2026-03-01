import {
  Injectable,
  Inject,
  ConflictException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { REPOSITORY } from '../../core/constants';
import { ResponseHelper, CommonHelper } from '../../core/helpers';
import type { Permission, ProjectModule } from '../../core/database/entities';
import { CreatePermissionDto } from './dto';

import { responseMessage } from './permissions-response';

@Injectable()
export class PermissionsService {
  constructor(
    @Inject(REPOSITORY.PERMISSION)
    private readonly permissionRepository: typeof Permission,
    @Inject(REPOSITORY.PROJECT_MODULE)
    private readonly projectModuleRepository: typeof ProjectModule
  ) {}

  async create(payload: CreatePermissionDto): Promise<object> {
    try {
      // Check if project module exists
      const projectModule = await this.projectModuleRepository.findOne({
        where: {
          id: payload.project_module_id,
          deleted_at: null,
        },
        attributes: ['id'],
      });

      if (!projectModule) {
        throw new NotFoundException(
          responseMessage.create.projectModuleNotFound
        );
      }

      const alreadyCreated = await this.permissionRepository.findOne({
        where: {
          slug: CommonHelper.slugify(payload.name, { lowercase: true }),
          deleted_at: null,
        },
        attributes: ['id', 'name'],
      });

      if (alreadyCreated) {
        throw new ConflictException(responseMessage.create.alreadyExists);
      }

      const createdPermission = await this.permissionRepository.create({
        name: payload.name,
        slug: CommonHelper.slugify(payload.name, { lowercase: true }),
        project_module_id: payload.project_module_id,
      });

      if (!createdPermission) {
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
