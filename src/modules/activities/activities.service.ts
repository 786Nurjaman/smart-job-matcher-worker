import { Injectable, Inject } from '@nestjs/common';
import { Op } from 'sequelize';
import type { WhereOptions } from 'sequelize';
import * as moment from 'moment';
import { Response } from 'express';
import { REPOSITORY, EXPORT_TYPE } from '../../core/constants';
import { ResponseHelper, CommonHelper } from '../../core/helpers';
import { Activity, Users } from '../../core/database/entities';
import {
  CreateActivityDto,
  ExportActivitiesDto,
  ListActivitiesDto,
} from './dto';
import { responseMessage } from './activities-response';
import { ExportService } from '../export/export.service';
import { ExportDefs } from '../export/export.default';

/** Filter shape shared by list and export (avoids Pick keyof DTO issues). */
interface ActivitiesFilterQuery {
  user_id?: number;
  action?: string;
  first_name?: string;
  last_name?: string;
  role?: string;
  country?: string;
  previous_value?: string;
  field_name?: string;
  current_value?: string;
  from_date?: string;
  to_date?: string;
  sort?: string;
  search?: string;
}

export interface LoginActivityMeta {
  ip?: string;
  userAgent?: string;
  hostName?: string;
  platform?: string;
  country?: string;
}

export interface LoginActivityPayload {
  user_id: number;
  first_name?: string;
  last_name?: string;
  practice_id?: number;
  role?: string;
  /** Country from IP lookup (not from users table) */
  country?: string;
  /** Meta stored in meta_information: ip, userAgent, hostName, platform, country */
  loginMeta?: LoginActivityMeta;
}

@Injectable()
export class ActivitiesService {
  constructor(
    @Inject(REPOSITORY.ACTIVITY)
    private readonly activityRepository: typeof Activity,
    @Inject(REPOSITORY.USER)
    private readonly userRepository: typeof Users,
    private readonly exportService: ExportService,
    private readonly exportDefs: ExportDefs
  ) {}

  async create(payload: CreateActivityDto): Promise<Activity> {
    try {
      const record = await this.activityRepository.create({
        first_name: payload.first_name,
        last_name: payload.last_name,
        user_id: payload.user_id,
        role: payload.role,
        country: payload.country,
        action: payload.action,
        field_name: payload.field_name,
        previous_value: payload.previous_value,
        current_value: payload.current_value,
        description: payload.description,
        meta_information: payload.meta_information
          ? JSON.stringify(payload.meta_information)
          : null,
      });
      return record;
    } catch (error) {
      ResponseHelper.throwError(error);
    }
  }

  /**
   * Log an update activity (reusable for any PUT/PATCH).
   * Does not throw on failure so the update operation still succeeds.
   */
  async logUpdateActivity(params: {
    action: string;
    description: string;
    user_id?: number;
    first_name?: string;
    last_name?: string;
    practice_id?: number;
    subscription_plan_id?: number;
    specialisation_id?: number;
    role?: string;
    country?: string;
    field_name?: string;
    previous_value?: string;
    current_value?: string;
    meta_information?: Record<string, unknown>;
  }): Promise<void> {
    try {
      await this.activityRepository.create({
        first_name: params.first_name,
        last_name: params.last_name,
        user_id: params.user_id,
        role: params.role,
        country: params.country,
        action: params.action,
        field_name: params.field_name,
        previous_value: params.previous_value,
        current_value: params.current_value,
        description: params.description,
        meta_information: params.meta_information
          ? JSON.stringify(params.meta_information)
          : null,
      });
    } catch (error) {
      console.error('Failed to log update activity:', error);
    }
  }

  /**
   * Log a login event into the activities table.
   * Call this after successful authentication.
   */
  async logLogin(payload: LoginActivityPayload): Promise<void> {
    try {
      const meta = payload.loginMeta;
      const metaJson =
        meta &&
        (meta.ip ||
          meta.userAgent ||
          meta.hostName ||
          meta.platform ||
          meta.country)
          ? JSON.stringify({
              ip: meta.ip,
              userAgent: meta.userAgent,
              hostName: meta.hostName,
              platform: meta.platform,
              country: meta.country,
            })
          : null;

      await this.activityRepository.create({
        first_name: payload.first_name,
        last_name: payload.last_name,
        user_id: payload.user_id,
        role: payload.role,
        country: payload.country ?? meta?.country ?? null,
        action: 'LOGIN',
        description: 'User logged in',
        meta_information: metaJson,
      });
    } catch (error) {
      // Do not throw on activity log failure so login still succeeds
      console.error('Failed to log login activity:', error);
    }
  }

  async findAll(query: ListActivitiesDto): Promise<object> {
    try {
      const page = query.page ?? 1;
      const size = query.limit;
      const { limit, offset } = CommonHelper.getPagination(page, size);
      const { where, order } = this.buildWhereAndOrder(query);

      const activities = await this.activityRepository.findAndCountAll({
        where,
        limit,
        offset,
        order,
        attributes: [
          'id',
          'first_name',
          'last_name',
          'user_id',
          'role',
          'country',
          'action',
          'field_name',
          'previous_value',
          'current_value',
          'description',
          'meta_information',
          'created_at',
          'updated_at',
        ],
      });

      return {
        message: responseMessage.list.success,
        ...CommonHelper.getPagingData(activities, page, limit),
      };
    } catch (error) {
      ResponseHelper.throwError(error);
    }
  }

  /**
   * Build where and order from export/list query (shared filter logic).
   */
  private buildWhereAndOrder(query: ActivitiesFilterQuery): {
    where: WhereOptions;
    order: [string, string][];
  } {
    const where: WhereOptions = {};
    if (query.user_id != null) where.user_id = query.user_id;
    if (query.action?.trim())
      where.action = { [Op.iLike]: `%${query.action.trim()}%` };
    if (query.first_name?.trim())
      where.first_name = { [Op.iLike]: `%${query.first_name.trim()}%` };
    if (query.last_name?.trim())
      where.last_name = { [Op.iLike]: `%${query.last_name.trim()}%` };
    if (query.role?.trim())
      where.role = { [Op.iLike]: `%${query.role.trim()}%` };
    if (query.country?.trim())
      where.country = { [Op.iLike]: `%${query.country.trim()}%` };
    if (query.previous_value?.trim())
      where.previous_value = {
        [Op.iLike]: `%${query.previous_value.trim()}%`,
      };
    if (query.field_name?.trim())
      where.field_name = { [Op.iLike]: `%${query.field_name.trim()}%` };
    if (query.current_value?.trim())
      where.current_value = {
        [Op.iLike]: `%${query.current_value.trim()}%`,
      };
    if (query.search?.trim()) {
      const term = `%${query.search.trim()}%`;
      (where as { [Op.or]?: WhereOptions[] })[Op.or] = [
        { first_name: { [Op.iLike]: term } },
        { last_name: { [Op.iLike]: term } },
        { role: { [Op.iLike]: term } },
        { country: { [Op.iLike]: term } },
        { action: { [Op.iLike]: term } },
        { previous_value: { [Op.iLike]: term } },
        { field_name: { [Op.iLike]: term } },
        { current_value: { [Op.iLike]: term } },
      ];
    }
    if (query.from_date || query.to_date) {
      where.created_at = {
        ...(query.from_date && { [Op.gte]: query.from_date }),
        ...(query.to_date && { [Op.lte]: query.to_date }),
      };
    }
    let order: [string, string][] = [['created_at', 'DESC']];
    if (query.sort) {
      const [field, direction] = query.sort.split(':').map((s) => s.trim());
      const validFields = [
        'created_at',
        'updated_at',
        'action',
        'first_name',
        'last_name',
        'role',
        'country',
      ];
      const validDirections = ['ASC', 'DESC'];
      if (
        field &&
        validFields.includes(field) &&
        validDirections.includes(direction?.toUpperCase())
      ) {
        order = [[field, direction.toUpperCase()]];
      }
    }
    return { where, order };
  }

  /**
   * Get activities data for export (no pagination, same filters as list).
   */
  async getExportData(
    query: ExportActivitiesDto
  ): Promise<Record<string, unknown>[]> {
    try {
      const { where, order } = this.buildWhereAndOrder(query);
      const activities = await this.activityRepository.findAll({
        where,
        order,
        attributes: [
          'id',
          'first_name',
          'last_name',
          'user_id',
          'role',
          'country',
          'action',
          'field_name',
          'previous_value',
          'current_value',
          'description',
          'meta_information',
          'created_at',
          'updated_at',
        ],
      });
      return activities.map((row) => {
        const firstName = row.first_name?.trim() ?? '';
        const lastName = row.last_name?.trim() ?? '';
        const name = [firstName, lastName].filter(Boolean).join(' ');
        return {
          Country: row.country ?? '',
          Name: name,
          'Action Date/Time': row.created_at
            ? moment(row.created_at).format('MM-DD-YYYY hh:mm:ss A')
            : '',
          Action: row.action ?? '',
          Field: row.field_name ?? '',
          'Previous Value': row.previous_value ?? '',
          'Current Value': row.current_value ?? '',
          Description: row.description ?? '',
        };
      });
    } catch (error) {
      ResponseHelper.throwError(error);
      return [];
    }
  }

  /**
   * Export activities to CSV, Excel, or PDF.
   */
  async exportActivities(
    query: ExportActivitiesDto,
    res: Response
  ): Promise<void> {
    const data = await this.getExportData(query);

    switch (query.type.toLowerCase()) {
      case EXPORT_TYPE.CSV:
        return this.exportService.generateCSV(
          this.exportDefs.createSheet({
            name: `Activities_Report_${moment().format('MM-DD-YYYY')}`,
            data,
          }),
          res
        );
      case EXPORT_TYPE.EXCEL:
        return this.exportService.generateExcel(
          this.exportDefs.createSheet({
            name: `Activities_Report_${moment().format('MM-DD-YYYY')}`,
            data,
          }),
          res
        );
      case EXPORT_TYPE.PDF:
        return this.exportService.generatePDF(
          this.exportDefs.createPDFSheet({
            name: `Activities_Report_${moment().format('MM-DD-YYYY')}`,
            layout: 'landscape',
            data,
          }),
          res
        );
      default:
        res.status(400).send('Invalid export format specified');
    }
  }
}
