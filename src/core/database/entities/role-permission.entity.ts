import sequelize from 'sequelize';
import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
  BelongsTo,
  ForeignKey,
} from 'sequelize-typescript';
import { Permission, Role } from '.';

@Table({
  tableName: 'role_permissions',
  timestamps: true,
})
export class RolePermission extends Model<RolePermission> {
  @Column({
    type: DataType.BIGINT,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  })
  id: number;

  @ForeignKey(() => Role)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
  })
  role_id: number;

  @BelongsTo(() => Role)
  role: Role;

  @ForeignKey(() => Permission)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
  })
  permission_id: number;

  @BelongsTo(() => Permission)
  permission: Permission;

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
}
