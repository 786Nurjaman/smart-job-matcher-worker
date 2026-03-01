import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Op } from 'sequelize';
import { REPOSITORY } from '../../core/constants';
import { ResponseHelper } from '../../core/helpers';
import type {
  RolePermission,
  Role,
  Permission,
} from '../../core/database/entities';
import { CreateRolePermissionDto } from './dto';

import { responseMessage } from './role-permissions-response';

@Injectable()
export class RolePermissionsService {
  constructor(
    @Inject(REPOSITORY.ROLE_PERMISSION)
    private readonly rolePermissionRepository: typeof RolePermission,
    @Inject(REPOSITORY.ROLE)
    private readonly roleRepository: typeof Role,
    @Inject(REPOSITORY.PERMISSION)
    private readonly permissionRepository: typeof Permission
  ) {}

  async create(payload: CreateRolePermissionDto): Promise<object> {
    try {
      // Check if role exists
      const role = await this.roleRepository.findOne({
        where: {
          id: payload.role_id,
          deleted_at: null,
        },
        attributes: ['id'],
      });

      if (!role) {
        throw new NotFoundException(responseMessage.create.roleNotFound);
      }

      // Remove duplicates from permission_ids array
      const uniquePermissionIds = [...new Set(payload.permission_ids)];

      // Check if all permissions exist
      const permissions = await this.permissionRepository.findAll({
        where: {
          id: { [Op.in]: uniquePermissionIds },
          deleted_at: null,
        },
        attributes: ['id'],
      });

      if (permissions.length !== uniquePermissionIds.length) {
        throw new NotFoundException(responseMessage.create.permissionNotFound);
      }

      // Check for existing role-permission combinations
      const existingRolePermissions =
        await this.rolePermissionRepository.findAll({
          where: {
            role_id: payload.role_id,
            permission_id: { [Op.in]: uniquePermissionIds },
            deleted_at: null,
          },
          attributes: ['permission_id'],
          raw: true,
        });

      const existingPermissionIds = existingRolePermissions.map((rp) =>
        Number(rp.permission_id)
      );

      // Filter out existing combinations
      const newPermissionIds = uniquePermissionIds.filter(
        (permissionId) => !existingPermissionIds.includes(Number(permissionId))
      );

      // If no new permissions to add, return success message
      if (newPermissionIds.length === 0) {
        return {
          message: responseMessage.create.success,
          created: 0,
          skipped: uniquePermissionIds.length,
        };
      }

      // Bulk insert new role-permission combinations
      const rolePermissionsToCreate = newPermissionIds.map((permissionId) => ({
        role_id: payload.role_id,
        permission_id: permissionId,
      }));

      const createdRolePermissions =
        await this.rolePermissionRepository.bulkCreate(rolePermissionsToCreate);

      if (!createdRolePermissions || createdRolePermissions.length === 0) {
        throw new BadRequestException(responseMessage.create.unableToCreate);
      }

      return {
        message: responseMessage.create.success,
        created: createdRolePermissions.length,
        skipped: existingPermissionIds.length,
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }
}
