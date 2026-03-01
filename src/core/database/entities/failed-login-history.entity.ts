import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Users } from '.';

@Table({
  tableName: 'failed_login_history',
  timestamps: false,
})
export class FailedLoginHistory extends Model<FailedLoginHistory> {
  @Column({
    type: DataType.BIGINT,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  })
  id: number;

  @ForeignKey(() => Users)
  @Column({ type: DataType.NUMBER, allowNull: true })
  user_id: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  device_ip: string;

  @CreatedAt
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  created_at?: string;

  @BelongsTo(() => Users)
  user: Users;
}
