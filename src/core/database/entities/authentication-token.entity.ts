import sequelize from 'sequelize';
import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  BelongsTo,
  ForeignKey,
} from 'sequelize-typescript';
import { Users } from './';

@Table({
  tableName: 'authentication_tokens',
  updatedAt: false,
})
export class AuthenticationToken extends Model<AuthenticationToken> {
  @Column({
    type: DataType.BIGINT,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  })
  id: number;

  @ForeignKey(() => Users)
  @Column({ type: DataType.NUMBER })
  user_id?: number;

  @Column({
    type: DataType.TEXT,
  })
  token: string;

  @Column({
    type: DataType.STRING,
  })
  user_type?: string;

  @Column({
    type: DataType.DATE,
  })
  last_accessed_at?: Date;

  @Column({
    type: DataType.DATE,
  })
  logout_at?: Date;

  @Column({ type: DataType.STRING })
  device_ip?: string;

  @Column({ type: DataType.TEXT })
  device_info?: string;

  @CreatedAt
  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: sequelize.literal('now()'),
  })
  created_at?: string;

  @BelongsTo(() => Users, 'user_id')
  user: Users;
}
