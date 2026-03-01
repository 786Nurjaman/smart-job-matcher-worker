import { Role } from '../../../core/database/entities';
import { REPOSITORY } from '../../../core/constants';

export const roleProviders = [
  {
    provide: REPOSITORY.ROLE,
    useValue: Role,
  },
];
