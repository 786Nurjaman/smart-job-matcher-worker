import type {
  ApiOperationOptions,
  ApiBodyOptions,
  ApiResponseOptions,
} from '@nestjs/swagger';

export const CreateRolePermissionDocs = {
  operation: {
    summary: 'Create role permissions',
    description:
      'Creates role-permission associations in the system.\n\n' +
      'Behavior and rules:\n' +
      '- `role_id` must reference an existing role.\n' +
      '- `permission_ids` must be an array of existing permission IDs.\n' +
      '- If a role-permission combination already exists, it will be skipped (not inserted again).\n' +
      '- Duplicate permission IDs in the array will be automatically removed.\n' +
      '- Returns the count of newly created associations and skipped (already existing) ones.\n\n' +
      'Permissions:\n' +
      '- Endpoint requires authentication. Ensure the caller provides a valid Bearer token.\n\n' +
      'Errors and edge-cases:\n' +
      '- 400: validation error (missing or invalid fields)\n' +
      '- 401: unauthenticated (no/invalid token)\n' +
      '- 403: forbidden (caller lacks permission)\n' +
      '- 404: not found (role or one or more permissions do not exist)\n',
  } as ApiOperationOptions,

  body: {
    description: 'Payload for creating role permissions',
    schema: {
      type: 'object',
      required: ['role_id', 'permission_ids'],
      properties: {
        role_id: {
          type: 'number',
          example: 1,
          description: 'ID of the role to assign permissions to',
        },
        permission_ids: {
          type: 'array',
          items: {
            type: 'number',
          },
          example: [1, 2, 3, 4],
          description:
            'Array of permission IDs to assign to the role. Duplicates will be automatically removed.',
        },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 201,
      description: 'Role permissions created successfully',
      schema: {
        example: {
          success: true,
          statusCode: 201,
          message: 'Role permissions created successfully',
          created: 3,
          skipped: 1,
        },
      },
    } as ApiResponseOptions,
    validationError: {
      status: 400,
      description: 'Validation or bad request',
      schema: {
        example: {
          success: false,
          statusCode: 400,
          message: 'Validation error',
          errors: {
            role_id: 'role_id must be a number',
            permission_ids: 'permission_ids must be an array',
          },
        },
      },
    } as ApiResponseOptions,
    notFound: {
      status: 404,
      description: 'Not found - role or one or more permissions do not exist',
      schema: {
        example: {
          success: false,
          statusCode: 404,
          message: 'Role not found',
        },
      },
    } as ApiResponseOptions,
    unauthorized: {
      status: 401,
      description: 'Unauthenticated - missing or invalid token',
      schema: {
        example: { success: false, statusCode: 401, message: 'Unauthorized' },
      },
    } as ApiResponseOptions,
    forbidden: {
      status: 403,
      description: 'Forbidden - caller lacks permission to perform this action',
      schema: {
        example: { success: false, statusCode: 403, message: 'Forbidden' },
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
