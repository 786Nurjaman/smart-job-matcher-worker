import type {
  ApiOperationOptions,
  ApiResponseOptions,
  ApiQueryOptions,
} from '@nestjs/swagger';

export const ListActivitiesDocs = {
  operation: {
    summary: 'List activities',
    description:
      'Retrieve a paginated list of activities (e.g. login events) with optional filters.\n\n' +
      'Query parameters:\n' +
      '- `page`, `limit`: pagination (defaults: page=1, limit=10)\n' +
      '- `user_id`, `practice_id`, `subscription_plan_id`, `specialisation_id`: filter by user, practice, subscription plan, or specialisation (exact)\n' +
      '- `action`, `first_name`, `last_name`, `role`, `country`, `previous_value`, `field_name`, `current_value`: search (partial match)\n' +
      '- `from_date`, `to_date`: filter by date range\n' +
      '- `sort`: sort by field and direction, e.g. `created_at:DESC` or `action:ASC`\n' +
      '- `search`: search across first_name, last_name, role, country, action, previous_value, field_name, current_value (partial match, any field)\n\n' +
      'Requires authentication (Bearer token).',
  } as ApiOperationOptions,

  queryParams: {
    page: {
      name: 'page',
      required: false,
      type: Number,
      description: 'Page number (default: 1)',
    } as ApiQueryOptions,
    limit: {
      name: 'limit',
      required: false,
      type: Number,
      description: 'Items per page (default: 10)',
    } as ApiQueryOptions,
    user_id: {
      name: 'user_id',
      required: false,
      type: Number,
      description: 'Filter by user ID',
    } as ApiQueryOptions,
    action: {
      name: 'action',
      required: false,
      type: String,
      description: 'Search by action (partial match, e.g. LOGIN)',
    } as ApiQueryOptions,
    first_name: {
      name: 'first_name',
      required: false,
      type: String,
      description: 'Search by first name (partial match)',
    } as ApiQueryOptions,
    last_name: {
      name: 'last_name',
      required: false,
      type: String,
      description: 'Search by last name (partial match)',
    } as ApiQueryOptions,
    role: {
      name: 'role',
      required: false,
      type: String,
      description: 'Search by role (partial match)',
    } as ApiQueryOptions,
    country: {
      name: 'country',
      required: false,
      type: String,
      description: 'Search by country (partial match)',
    } as ApiQueryOptions,
    previous_value: {
      name: 'previous_value',
      required: false,
      type: String,
      description: 'Search by previous value (partial match)',
    } as ApiQueryOptions,
    field_name: {
      name: 'field_name',
      required: false,
      type: String,
      description: 'Search by field name (partial match)',
    } as ApiQueryOptions,
    current_value: {
      name: 'current_value',
      required: false,
      type: String,
      description: 'Search by current value (partial match)',
    } as ApiQueryOptions,
    from_date: {
      name: 'from_date',
      required: false,
      type: String,
      description: 'Filter from date (ISO or date string)',
    } as ApiQueryOptions,
    to_date: {
      name: 'to_date',
      required: false,
      type: String,
      description: 'Filter to date (ISO or date string)',
    } as ApiQueryOptions,
    sort: {
      name: 'sort',
      required: false,
      type: String,
      description:
        'Sort by field:direction (e.g. created_at:DESC). Allowed fields: created_at, updated_at, action, first_name, last_name, role, country',
    } as ApiQueryOptions,
    search: {
      name: 'search',
      required: false,
      type: String,
      description:
        'Search across first_name, last_name, role, country, action, previous_value, field_name, current_value (partial match)',
    } as ApiQueryOptions,
  },

  responses: {
    success: {
      status: 200,
      description: 'Activities retrieved successfully',
      schema: {
        example: {
          message: 'Activities retrieved successfully',
          totalItems: 100,
          totalPages: 10,
          currentPage: 1,
          rows: [
            {
              id: 1,
              first_name: 'John',
              last_name: 'Doe',
              user_id: 1,
              role: 'owner',
              country: 'US',
              action: 'LOGIN',
              description: 'User logged in',
              meta_information:
                '{"ip":"127.0.0.1","userAgent":"...","platform":"linux","hostname":"server","country":"US"}',
              created_at: '2025-02-03T12:00:00.000Z',
              updated_at: '2025-02-03T12:00:00.000Z',
            },
          ],
        },
      },
    } as ApiResponseOptions,
    unauthorized: {
      status: 401,
      description: 'Unauthorized - missing or invalid token',
      schema: {
        example: { success: false, statusCode: 401, message: 'Unauthorized' },
      },
    } as ApiResponseOptions,
    serverError: {
      status: 500,
      description: 'Internal server error',
      schema: {
        example: {
          success: false,
          statusCode: 500,
          message: 'Internal Server Error',
        },
      },
    } as ApiResponseOptions,
  },
};

export const ExportActivitiesDocs = {
  operation: {
    summary: 'Export activities',
    description:
      'Export activities data in the specified format (*CSV*, *Excel*, or *PDF*). Uses the same filters as the list endpoint (user_id, practice_id, subscription_plan_id, action, dates, search, etc.).',
  } as ApiOperationOptions,

  queryParams: {
    type: {
      name: 'type',
      required: true,
      enum: ['csv', 'excel', 'pdf'],
      description: 'Export format: csv, excel, or pdf',
    } as ApiQueryOptions,
    user_id: {
      name: 'user_id',
      required: false,
      type: Number,
      description: 'Filter by user ID',
    } as ApiQueryOptions,
    action: {
      name: 'action',
      required: false,
      type: String,
      description: 'Search by action (partial match)',
    } as ApiQueryOptions,
  },

  responses: {
    success: {
      status: 200,
      description: 'File exported successfully',
      content: {
        'application/octet-stream': {
          schema: { type: 'string', format: 'binary' },
        },
      },
    } as ApiResponseOptions,
    badRequest: {
      status: 400,
      description: 'Invalid export format or no data',
      schema: { example: 'Invalid export format specified' },
    } as ApiResponseOptions,
    unauthorized: {
      status: 401,
      description: 'Unauthorized - missing or invalid token',
      schema: {
        example: { success: false, statusCode: 401, message: 'Unauthorized' },
      },
    } as ApiResponseOptions,
    serverError: {
      status: 500,
      description: 'Internal server error',
      schema: {
        example: {
          success: false,
          statusCode: 500,
          message: 'Internal Server Error',
        },
      },
    } as ApiResponseOptions,
  },
};
