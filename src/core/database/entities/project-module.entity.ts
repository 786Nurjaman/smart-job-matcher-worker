import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
  HasMany,
  BelongsTo,
} from 'sequelize-typescript';
import { Permission } from '.';
import sequelize from 'sequelize';

@Table({
  tableName: 'project_modules',
  timestamps: true,
})
export class ProjectModule extends Model<ProjectModule> {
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


  @BelongsTo(() => ProjectModule, {
    foreignKey: 'parent_id',
    as: 'parent',
  })
  parent: ProjectModule;

  @HasMany(() => ProjectModule, {
    foreignKey: 'parent_id',
    as: 'children',
  })
  children: ProjectModule[];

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

  @HasMany(() => Permission)
  permissions: Permission[];
}
