import { ProjectModule } from '../../../core/database/entities';
import { REPOSITORY } from '../../../core/constants';

export const projectModuleProviders = [
  {
    provide: REPOSITORY.PROJECT_MODULE,
    useValue: ProjectModule,
  },
];
