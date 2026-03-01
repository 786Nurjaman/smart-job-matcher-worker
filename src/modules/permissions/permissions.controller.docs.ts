import type {
  ApiOperationOptions,
  ApiBodyOptions,
  ApiResponseOptions,
} from '@nestjs/swagger';

export const CreatePermissionDocs = {
  operation: {
    summary: 'Create a new permission',
    description:
      'Creates a new permission in the system.\n\n' +
      'Behavior and rules:\n' +
      '- `name` must be unique within the same project module (case-insensitive). Creating a permission with an existing name in the same module returns 409.\n' +
      '- `project_module_id` is required and must reference an existing project module.\n' +
      '- `slug` is automatically generated from the name using slugify.\n\n' +
      'Permissions:\n' +
      '- Endpoint requires authentication. Ensure the caller provides a valid Bearer token.\n\n' +
      'Errors and edge-cases:\n' +
      '- 400: validation error (missing or invalid fields)\n' +
      '- 401: unauthenticated (no/invalid token)\n' +
      '- 403: forbidden (caller lacks permission)\n' +
      '- 404: not found (project module does not exist)\n' +
      '- 409: conflict (permission name already exists in this module)\n',
  } as ApiOperationOptions,

  body: {
    description: 'Payload for creating a permission',
    schema: {
      type: 'object',
      required: ['name', 'project_module_id'],
      properties: {
        name: {
          type: 'string',
          example: 'create_user',
          description:
            'Unique permission name within the project module (case-insensitive)',
        },
        project_module_id: {
          type: 'number',
          example: 1,
          description: 'ID of the project module this permission belongs to',
        },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 201,
      description: 'Permission created successfully',
      schema: {
        example: {
          success: true,
          statusCode: 201,
          message: 'Permission created successfully',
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
            project_module_id: 'project_module_id must be a number',
          },
        },
      },
    } as ApiResponseOptions,
    notFound: {
      status: 404,
      description: 'Not found - project module does not exist',
      schema: {
        example: {
          success: false,
          statusCode: 404,
          message: 'Project module not found',
        },
      },
    } as ApiResponseOptions,
    conflict: {
      status: 409,
      description: 'Conflict - permission name already exists in this module',
      schema: {
        example: {
          success: false,
          statusCode: 409,
          message: 'Permission with this name already exists in this module',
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
