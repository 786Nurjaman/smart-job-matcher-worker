import { Users, AuthenticationToken } from '../../../core/database/entities';
import { REPOSITORY } from '../../../core/constants';

export const userProviders = [
  {
    provide: REPOSITORY.USER,
    useValue: Users,
  },
  {
    provide: REPOSITORY.AUTH_TOKEN,
    useValue: AuthenticationToken,
  },
];
