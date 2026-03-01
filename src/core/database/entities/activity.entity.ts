import sequelize from 'sequelize';
import {
  Column,
  Model,
  DataType,
  UpdatedAt,
  CreatedAt,
  Table,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import {
  Users
} from '.';

@Table({
  tableName: 'activities',
})
export class Activity extends Model<Activity> {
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

  @ForeignKey(() => Users)
  @Column({
    type: DataType.BIGINT,
    allowNull: true,
  })
  user_id?: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  role?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  country?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  action?: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  field_name?: string;

  @Column({
    type: DataType.TEXT('long'),
    allowNull: true,
  })
  previous_value?: string;

  @Column({
    type: DataType.TEXT('long'),
    allowNull: true,
  })
  current_value?: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description?: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  meta_information?: string;

  @CreatedAt
  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: sequelize.literal('now()'),
  })
  created_at?: Date;

  @UpdatedAt
  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: sequelize.literal('now()'),
  })
  updated_at?: Date;

  @BelongsTo(() => Users, 'user_id')
  user?: Users;

}
