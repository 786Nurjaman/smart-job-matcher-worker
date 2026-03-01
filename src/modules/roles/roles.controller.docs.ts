import type {
  ApiOperationOptions,
  ApiBodyOptions,
  ApiResponseOptions,
} from '@nestjs/swagger';

export const CreateRoleDocs = {
  operation: {
    summary: 'Create a new role',
    description:
      'Creates a new role in the system.\n\n' +
      'Behavior and rules:\n' +
      '- `name` must be unique (case-insensitive). Creating a role with an existing name returns 409.\n' +
      '- `description` is optional and provides additional information about the role.\n' +
      'Permissions:\n' +
      '- Endpoint requires authentication. Ensure the caller provides a valid Bearer token.\n\n' +
      'Errors and edge-cases:\n' +
      '- 400: validation error (missing or invalid fields)\n' +
      '- 401: unauthenticated (no/invalid token)\n' +
      '- 403: forbidden (caller lacks permission)\n' +
      '- 409: conflict (role name already exists)\n',
  } as ApiOperationOptions,

  body: {
    description: 'Payload for creating a role',
    schema: {
      type: 'object',
      required: ['name', 'label'],
      properties: {
        name: {
          type: 'string',
          example: 'admin',
          description: 'Unique role name (case-insensitive)',
        },
        description: {
          type: 'string',
          example: 'Full system administrator with all permissions',
          description: 'Optional description of the role',
        }
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 201,
      description: 'Role created successfully',
      schema: {
        example: {
          success: true,
          statusCode: 201,
          message: 'Role created successfully',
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
            name: 'name should not be empty',
            label: 'label should not be empty',
          },
        },
      },
    } as ApiResponseOptions,
    conflict: {
      status: 409,
      description: 'Conflict - role name already exists',
      schema: {
        example: {
          success: false,
          statusCode: 409,
          message: 'Role with this name already exists',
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
