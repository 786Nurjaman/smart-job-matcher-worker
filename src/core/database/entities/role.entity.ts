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
} from 'sequelize-typescript';
import { RolePermission, Users } from '.';

@Table({
  tableName: 'roles',
})
export class Role extends Model<Role> {
  @Column({
    type: DataType.BIGINT,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  })
  id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  slug: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description: string;

  @Column({
    type: DataType.BIGINT,
    allowNull: true,
  })
  practice_id: number;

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

  @HasMany(() => RolePermission)
  rolePermissions: RolePermission[];

  @HasMany(() => Users, 'role_id')
  users: Users[];
}
