import { ENV } from '../constants';
import { IDatabaseConfigAttributes } from '../interfaces/dbConfig.interface';

interface IMigrationConfig {
  test: IDatabaseConfigAttributes;
  development: IDatabaseConfigAttributes;
  staging: IDatabaseConfigAttributes;
  production: IDatabaseConfigAttributes;
}

const migrationConfig: IMigrationConfig = {
  test: {
    username: ENV.DB_USER,
    password: ENV.DB_PASS,
    database: ENV.DB_NAME_TEST,
    host: ENV.DB_HOST,
    port: ENV.DB_PORT,
    dialect: ENV.DB_DIALECT,
  },
  development: {
    username: ENV.DB_USER,
    password: ENV.DB_PASS,
    database: ENV.DB_NAME_DEVELOPMENT,
    host: ENV.DB_HOST,
    port: Number(ENV.DB_PORT),
    dialect: ENV.DB_DIALECT,
    logging: false,
    dialectOptions: {
      useUTC: false,
      ssl: {
        require: true,
        rejectUnauthorized: false, // required for AWS RDS
      },
    },
  },
  staging: {
    username: ENV.DB_USER,
    password: ENV.DB_PASS,
    database: ENV.DB_NAME_STAGING,
    host: ENV.DB_HOST,
    port: Number(ENV.DB_PORT),
    dialect: ENV.DB_DIALECT,
    logging: false,
    dialectOptions: {
      useUTC: false,
      ssl: {
        require: true,
        rejectUnauthorized: false, // required for AWS RDS
      },
    },
  },
  production: {
    username: ENV.DB_USER,
    password: ENV.DB_PASS,
    database: ENV.DB_NAME_PRODUCTION,
    host: ENV.DB_HOST,
    port: Number(ENV.DB_PORT),
    dialect: ENV.DB_DIALECT,
    logging: false,
    dialectOptions: {
      useUTC: false,
      ssl: {
        require: true,
        rejectUnauthorized: false, // required for AWS RDS
      },
    },
  },
};

export = migrationConfig;
