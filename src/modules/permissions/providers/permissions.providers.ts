import { Permission, ProjectModule } from '../../../core/database/entities';
import { REPOSITORY } from '../../../core/constants';

export const permissionProviders = [
  {
    provide: REPOSITORY.PERMISSION,
    useValue: Permission,
  },
  {
    provide: REPOSITORY.PROJECT_MODULE,
    useValue: ProjectModule,
  },
];
