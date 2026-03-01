import sequelize from 'sequelize';
import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
  HasMany,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { ProjectModule, RolePermission } from '.';

@Table({
  tableName: 'permissions',
  timestamps: true,
})
export class Permission extends Model<Permission> {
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

  @ForeignKey(() => ProjectModule)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
  })
  project_module_id: number;

  @BelongsTo(() => ProjectModule)
  projectModule: ProjectModule;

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
}
