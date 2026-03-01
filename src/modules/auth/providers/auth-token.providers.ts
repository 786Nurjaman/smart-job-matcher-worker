import { REPOSITORY } from '../../../core/constants';
import {
  Users,
  FailedLoginHistory,
  AuthenticationToken,
} from '../../../core/database/entities';

export const authTokenProviders = [
  {
    provide: REPOSITORY.AUTH_TOKEN,
    useValue: AuthenticationToken,
  },
  {
    provide: REPOSITORY.USER,
    useValue: Users,
  },
  {
    provide: REPOSITORY.FAILED_LOGIN_HISTORY,
    useValue: FailedLoginHistory,
  },
];
