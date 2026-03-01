import 'dotenv/config';

export const SEQUELIZE = 'SEQUELIZE';
export const TEST = 'test';
export const DEVELOPMENT = 'development';
export const STAGING = 'staging';
export const PRODUCTION = 'production';
export const JWT_TOKEN_EXPIRATION = '1d'; // 1 day

export const ENV = {
  API_PORT: process.env.API_PORT,

  NODE_ENV: process.env.NODE_ENV,

  SWAGGER_USERNAME: process.env.SWAGGER_USERNAME,
  SWAGGER_PASSWORD: process.env.SWAGGER_PASSWORD,

  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS,
  DB_NAME_TEST: process.env.DB_NAME_TEST,
  DB_NAME_DEVELOPMENT: process.env.DB_NAME_DEVELOPMENT,
  DB_NAME_STAGING: process.env.DB_NAME_STAGING,
  DB_NAME_PRODUCTION: process.env.DB_NAME_PRODUCTION,
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_DIALECT: process.env.DB_DIALECT,

  JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,


  FRONTEND_URL: process.env.FRONTEND_URL,
  
};

export const REPOSITORY = {
  AUTH_TOKEN: 'AUTH_TOKEN_REPOSITORY',
  USER: 'USER_REPOSITORY',
  FAILED_LOGIN_HISTORY: 'FAILED_LOGIN_HISTORY_REPOSITORY',
  ROLE: 'ROLE_REPOSITORY',
  PERMISSION: 'PERMISSION_REPOSITORY',
  PROJECT_MODULE: 'PROJECT_MODULE_REPOSITORY',
  ROLE_PERMISSION: 'ROLE_PERMISSION_REPOSITORY',
  ACTIVITY: 'ACTIVITY_REPOSITORY',
  SUBSCRIPTION_PLANS: 'SUBSCRIPTION_PLANS_REPOSITORY',
  SUBSCRIPTION_CONFIGURATIONS: 'SUBSCRIPTION_CONFIGURATIONS_REPOSITORY',
  SUBSCRIPTION_HISTORY: 'SUBSCRIPTION_HISTORY_REPOSITORY',
};

export const PAGINATE_SETTINGS = {
  limit: 10,
};

export const S3_FILE_UPLOAD_PATH = {
  PROFILE_IMAGE: 'profile-image',
};

export const QUEUE_PREFIX = 'DC_PROCESSING_QUEUE';

export const MAIL_QUEUE = {
  FORGOT_PASSWORD_MAIL: 'FORGOT_PASSWORD_MAIL',
  INVITATION_SEND_TO_PRACTICE: 'INVITATION_SEND_TO_PRACTICE',
};

export const SMS_QUEUE = {};

export const PUSH_QUEUE = {};

export const PROCESS_QUEUE = {};

export const NUMBERS = {
  ZERO: 0,
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
  SIX: 6,
  TEN: 10,
  TWELVE: 12,
  TWENTY: 20,
  NINETY: 90,
};

export const ROLE = {
  OWNER: 'owner',
  STAFF: 'staff',
  ADMIN: 'admin',
};

export const DURATION = {
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
};

export const SYNC_MODE = {
  HOURLY: 'hourly',
  REALTIME: 'realtime',
};

export const COLOR = {
  red: (text) => `\x1b[31m${text}\x1b[0m`,
  green: (text) => `\x1b[32m${text}\x1b[0m`,
  yellow: (text) => `\x1b[33m${text}\x1b[0m`,
  blue: (text) => `\x1b[34m${text}\x1b[0m`,
};

export const LOGGED_IN_THROUGH = {
  PASSWORD: 'password',
  GOOGLE: 'google',
  FACEBOOK: 'facebook',
  GITHUB: 'github',
};

export const USER_STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SUSPENDED: 'SUSPENDED',
  INVITE_SENT: 'INVITE_SENT',
  BLOCKED: 'BLOCKED',
};

export const PRACTICE_STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SUSPENDED: 'SUSPENDED',
  PENDING: 'PENDING',
  BLOCKED: 'BLOCKED',
};

export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'ACTIVE',
  PENDING: 'PENDING',
  DEACTIVATE: 'DEACTIVATE',
};

export const EXPORT_TYPE = {
  CSV: 'csv',
  EXCEL: 'excel',
  PDF: 'pdf',
};
