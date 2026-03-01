import { Sequelize } from 'sequelize-typescript';
import {
  ENV,
  SEQUELIZE,
  TEST,
  DEVELOPMENT,
  STAGING,
  PRODUCTION,
} from '../constants';
import { databaseConfig } from './database.config';
import * as model from './entities';

export const databaseProviders = [
  {
    provide: SEQUELIZE,
    useFactory: async () => {
      let config: object;
      switch (ENV.NODE_ENV) {
        case TEST:
          config = databaseConfig.test;
          break;
        case DEVELOPMENT:
          config = databaseConfig.development;
          break;
        case STAGING:
          config = databaseConfig.staging;
          break;
        case PRODUCTION:
          config = databaseConfig.production;
          break;
        default:
          config = databaseConfig.development;
      }
      const sequelize = new Sequelize(config);
      sequelize.addModels([...Object.values(model)]);
      await sequelize.sync();
      return sequelize;
    },
  },
];
