import sequelize from 'sequelize';
import {
  Column,
  Model,
  DataType,
  UpdatedAt,
  CreatedAt,
  HasMany,
  DeletedAt,
  Table,
  BelongsTo,
  ForeignKey,
} from 'sequelize-typescript';
import { AuthenticationToken, Role } from '.';

@Table({
  tableName: 'users',
})
export class Users extends Model<Users> {
  @Column({
    type: DataType.BIGINT,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  })
  id: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  first_name?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  last_name?: string;

  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
  })
  email: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
    unique: true,
  })
  phone: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  country_code?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  password: string;

  @ForeignKey(() => Role)
  @Column({
    type: DataType.BIGINT,
    allowNull: true,
  })
  role_id?: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  profile_image?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  password_verification_code?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  token_otp?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  status?: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: true,
    defaultValue: false,
  })
  is_email_verified?: boolean;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: true,
    defaultValue: false,
  })
  is_phone_verified?: boolean;

  @CreatedAt
  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: sequelize.literal('now()'),
  })
  created_at?: string;

  @UpdatedAt
  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: sequelize.literal('now()'),
  })
  updated_at?: Date;

  @DeletedAt
  @Column({
    type: DataType.DATE,
  })
  deleted_at?: string;

  @HasMany(() => AuthenticationToken, 'user_id')
  authTokens: AuthenticationToken[];

  @BelongsTo(() => Role, 'role_id')
  role?: Role;
}
