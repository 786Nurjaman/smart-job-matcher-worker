import { Activity, Users } from '../../../core/database/entities';
import { REPOSITORY } from '../../../core/constants';

export const activityProviders = [
  {
    provide: REPOSITORY.ACTIVITY,
    useValue: Activity,
  },
  {
    provide: REPOSITORY.USER,
    useValue: Users,
  },
];
