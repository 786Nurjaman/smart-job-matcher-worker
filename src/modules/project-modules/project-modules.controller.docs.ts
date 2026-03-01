import type {
  ApiOperationOptions,
  ApiBodyOptions,
  ApiResponseOptions,
} from '@nestjs/swagger';

export const CreateProjectModuleDocs = {
  operation: {
    summary: 'Create a new project module',
    description:
      'Creates a new project module in the system.\n\n' +
      'Behavior and rules:\n' +
      '- `name` must be unique. Creating a project module with an existing name returns 409.\n' +
      '- `parent_id` is optional and can be used to create a child module under a parent module.\n' +
      '- If `parent_id` is provided, it must reference an existing project module.\n' +
      '- Project modules can be organized in a hierarchical structure using parent_id.\n\n' +
      'Permissions:\n' +
      '- Endpoint requires authentication. Ensure the caller provides a valid Bearer token.\n\n' +
      'Errors and edge-cases:\n' +
      '- 400: validation error (missing or invalid fields)\n' +
      '- 401: unauthenticated (no/invalid token)\n' +
      '- 403: forbidden (caller lacks permission)\n' +
      '- 404: not found (parent module does not exist)\n' +
      '- 409: conflict (project module name already exists)\n',
  } as ApiOperationOptions,

  body: {
    description: 'Payload for creating a project module',
    schema: {
      type: 'object',
      required: ['name'],
      properties: {
        name: {
          type: 'string',
          example: 'User Management',
          description: 'Unique project module name',
        },
        parent_id: {
          type: 'number',
          example: 1,
          description:
            'Optional ID of the parent module (for hierarchical structure)',
        },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 201,
      description: 'Project module created successfully',
      schema: {
        example: {
          success: true,
          statusCode: 201,
          message: 'Project module created successfully',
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
          },
        },
      },
    } as ApiResponseOptions,
    notFound: {
      status: 404,
      description: 'Not found - parent module does not exist',
      schema: {
        example: {
          success: false,
          statusCode: 404,
          message: 'Parent module not found',
        },
      },
    } as ApiResponseOptions,
    conflict: {
      status: 409,
      description: 'Conflict - project module name already exists',
      schema: {
        example: {
          success: false,
          statusCode: 409,
          message: 'Project module with this name already exists',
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
