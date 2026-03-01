import {
  RolePermission,
  Role,
  Permission,
} from '../../../core/database/entities';
import { REPOSITORY } from '../../../core/constants';

export const rolePermissionProviders = [
  {
    provide: REPOSITORY.ROLE_PERMISSION,
    useValue: RolePermission,
  },
  {
    provide: REPOSITORY.ROLE,
    useValue: Role,
  },
  {
    provide: REPOSITORY.PERMISSION,
    useValue: Permission,
  },
];
