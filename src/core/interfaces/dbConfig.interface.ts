import { DataTypes } from 'sequelize';
export interface IDatabaseConfigAttributes {
  username?: string;
  password?: string;
  database?: string;
  host?: string;
  port?: number | string;
  dialect?: string;
  urlDatabase?: string;
  logging?: boolean;
  ssl?: boolean;
  dialectOptions?: object;
  timezone?: string;
}

export interface IDatabaseConfig {
  test: IDatabaseConfigAttributes;
  development: IDatabaseConfigAttributes;
  staging: IDatabaseConfigAttributes;
  production: IDatabaseConfigAttributes;
}

export interface SequelizeStatic {
  BIGINT: typeof DataTypes.BIGINT;
  STRING: typeof DataTypes.STRING;
  TEXT: typeof DataTypes.TEXT;
  ENUM: typeof DataTypes.ENUM;
  JSONB: typeof DataTypes.JSONB;
  DATE: typeof DataTypes.DATE;
  BOOLEAN: typeof DataTypes.BOOLEAN;
  DECIMAL: typeof DataTypes.DECIMAL;
  INTEGER: typeof DataTypes.INTEGER;
  literal: (val: string) => any;
  fn: (fn: string) => any;
}
