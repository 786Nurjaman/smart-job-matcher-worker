import type {
  ApiOperationOptions,
  ApiBodyOptions,
  ApiResponseOptions,
  ApiParamOptions,
} from '@nestjs/swagger';

export const CreateUserDocs = {
  operation: {
    summary: 'Create a new user',
    description:
      'Creates a new user account in the system. Passwords supplied will be hashed server-side.\n\n' +
      'Behavior and rules:\n' +
      '- `email` and `phone` are unique across the platform; creating a user with existing email/phone returns 409.\n' +
      '- `password`, if provided, will be hashed using the configured algorithm and stored securely.\n' +
      '- `role` must be one of the allowed roles (OWNER or CUSTOMER).\n' +
      '- `workspace_id` may be provided to assign the user to an existing workspace; the requesting user must have permission to add members to that workspace.\n\n' +
      'Permissions:\n' +
      '- Endpoint typically requires an admin or workspace-manager role. Ensure the caller provides a valid Bearer token.\n\n' +
      'Errors and edge-cases:\n' +
      '- 400: validation error (missing or invalid fields)\n' +
      '- 401: unauthenticated (no/invalid token)\n' +
      '- 403: forbidden (caller lacks permission to create a user in the specified workspace)\n' +
      '- 409: conflict (email or phone already in use)\n',
  } as ApiOperationOptions,

  body: {
    description: 'Payload for creating a user',
    schema: {
      type: 'object',
      required: ['first_name', 'last_name', 'email', 'is_app_owner', 'role'],
      properties: {
        first_name: { type: 'string', example: 'John' },
        last_name: { type: 'string', example: 'Doe' },
        email: {
          type: 'string',
          format: 'email',
          example: 'john.doe@example.com',
        },
        phone: { type: 'string', example: '61400123456' },
        password: { type: 'string', example: 'StrongP@ssw0rd' },
        role: {
          type: 'string',
          example: 'customer',
          description: 'owner | customer',
        },
        workspace_id: { type: 'number', example: 1 },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 201,
      description: 'User created successfully',
      schema: {
        example: {
          success: true,
          statusCode: 201,
          message: 'User created successfully',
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
            email: 'email must be an email',
            password: 'password must be at least 8 characters',
          },
        },
      },
    } as ApiResponseOptions,
    conflict: {
      status: 409,
      description: 'Conflict - email or phone already exists',
      schema: {
        example: {
          success: false,
          statusCode: 409,
          message: 'Email or phone already registered',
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

export const ProfileDocs = {
  operation: {
    summary: 'Get current authenticated user profile',
    description:
      'Returns profile details for the currently authenticated user. Requires a valid Bearer token in the Authorization header.\n\n' +
      'Response includes the user personal details, role, assigned workspace(s) and basic account metadata. Sensitive fields such as password will never be returned.',
  } as ApiOperationOptions,
  responses: {
    success: {
      status: 200,
      description: 'Profile retrieved successfully',
      schema: {
        example: {
          success: true,
          statusCode: 200,
          message: 'Profile details fetched',
          data: {
            user: {
              id: 123,
              first_name: 'John',
              last_name: 'Doe',
              email: 'john.doe@example.com',
              phone: '61400123456',
              role: 'owner'
            },
          },
        },
      },
    } as ApiResponseOptions,
    notFound: {
      status: 404,
      description: 'User not found',
      schema: {
        example: {
          success: false,
          statusCode: 404,
          message: 'User not found',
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

export const UpdateProfileDocs = {
  operation: {
    summary: 'Update profile details',
    description: `Updates user profile information.
    
    Updateable fields:
    - first_name
    - last_name
    - phone
    - profile_image
    
    Rules:
    - At least one field must be provided for update
    - First/last name must be at least 2 characters
    - Phone must be unique
    - User must exist
    
    Requires valid JWT token.`,
  } as ApiOperationOptions,

  body: {
    description: 'Profile update payload',
    schema: {
      type: 'object',
      required: [],
      properties: {
        first_name: {
          type: 'string',
          example: 'Jonathan',
          description: 'Updated first name (optional)',
        },
        last_name: {
          type: 'string',
          example: 'Smith',
          description: 'Updated last name (optional)',
        },
        phone: {
          type: 'string',
          example: '9876543210',
          description: 'Updated phone number (optional)',
        },
        email: {
          type: 'string',
          format: 'email',
          example: 'john.doe@example.com',
          description: 'Updated email address',
        },
        profile_image: {
          type: 'string',
          example: 'https://example.com/new-image.jpg',
          description: 'Updated profile image URL (optional)',
        },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 200,
      description: 'Profile updated successfully',
      schema: {
        example: {
          success: true,
          statusCode: 200,
          message: 'Profile updated successfully',
        },
      },
    } as ApiResponseOptions,
    validationError: {
      status: 400,
      description: 'Validation error',
      schema: {
        example: {
          success: false,
          statusCode: 400,
          message: 'Validation error',
          errors: { first_name: 'First name must be at least 2 characters' },
        },
      },
    } as ApiResponseOptions,
    notFound: {
      status: 404,
      description: 'User not found',
      schema: {
        example: { success: false, statusCode: 404, message: 'User not found' },
      },
    } as ApiResponseOptions,
    unauthorized: {
      status: 401,
      description: 'Unauthorized - missing/invalid token',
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

export const UpdateUserDocs = {
  param: {
    name: 'id',
    type: 'number',
    description: 'User ID to update',
    example: 123,
  } as ApiParamOptions,

  operation: {
    summary: 'Update user details',
    description: `Updates user profile information.
    
    Updateable fields:
    - first_name
    - last_name
    - phone
    - profile_image
    
    Rules:
    - At least one field must be provided for update
    - First/last name must be at least 2 characters
    - Phone must be unique
    - User must exist
    
    Requires valid JWT token.`,
  } as ApiOperationOptions,

  body: {
    description: 'User update payload',
    schema: {
      type: 'object',
      required: [],
      properties: {
        first_name: {
          type: 'string',
          example: 'Jonathan',
          description: 'Updated first name (optional)',
        },
        last_name: {
          type: 'string',
          example: 'Smith',
          description: 'Updated last name (optional)',
        },
        phone: {
          type: 'string',
          example: '9876543210',
          description: 'Updated phone number (optional)',
        },
        email: {
          type: 'string',
          format: 'email',
          example: 'john.doe@example.com',
          description: 'Updated email address',
        },
        profile_image: {
          type: 'string',
          example: 'https://example.com/new-image.jpg',
          description: 'Updated profile image URL (optional)',
        },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 200,
      description: 'User updated successfully',
      schema: {
        example: {
          success: true,
          statusCode: 200,
          message: 'User updated successfully',
        },
      },
    } as ApiResponseOptions,
    validationError: {
      status: 400,
      description: 'Validation error',
      schema: {
        example: {
          success: false,
          statusCode: 400,
          message: 'Validation error',
          errors: { first_name: 'First name must be at least 2 characters' },
        },
      },
    } as ApiResponseOptions,
    notFound: {
      status: 404,
      description: 'User not found',
      schema: {
        example: { success: false, statusCode: 404, message: 'User not found' },
      },
    } as ApiResponseOptions,
    unauthorized: {
      status: 401,
      description: 'Unauthorized - missing/invalid token',
      schema: {
        example: { success: false, statusCode: 401, message: 'Unauthorized' },
      },
    } as ApiResponseOptions,
    forbidden: {
      status: 403,
      description: 'Forbidden - cannot update another user',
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

export const DeleteUserDocs = {
  param: {
    name: 'id',
    type: 'number',
    description: 'User ID to delete (soft delete)',
    example: 123,
  } as ApiParamOptions,

  operation: {
    summary: 'Delete user (soft delete)',
    description: `Soft deletes a user account by setting deleted_at timestamp.
    
    Behavior:
    - User record is NOT permanently removed from database
    - deleted_at field is set to current timestamp
    - User cannot login after deletion
    - Account can be restored by clearing deleted_at
    - All associated data (workspace memberships, tokens) remains
    
    Rules:
    - User must exist
    - Cannot delete already deleted user
    - Requires valid JWT token
    
    Note: This is a soft delete. For hard delete, use database administration tools.`,
  } as ApiOperationOptions,

  responses: {
    success: {
      status: 200,
      description: 'User deleted successfully (soft delete)',
      schema: {
        example: {
          success: true,
          statusCode: 200,
          message: 'User deleted successfully',
        },
      },
    } as ApiResponseOptions,
    validationError: {
      status: 400,
      description: 'Validation error',
      schema: {
        example: {
          success: false,
          statusCode: 400,
          message: 'Validation error',
          errors: { id: 'id must be a number' },
        },
      },
    } as ApiResponseOptions,
    notFound: {
      status: 404,
      description: 'User not found',
      schema: {
        example: { success: false, statusCode: 404, message: 'User not found' },
      },
    } as ApiResponseOptions,
    conflict: {
      status: 409,
      description: 'User is already deleted',
      schema: {
        example: {
          success: false,
          statusCode: 409,
          message: 'User is already deleted',
        },
      },
    } as ApiResponseOptions,
    unauthorized: {
      status: 401,
      description: 'Unauthorized - missing/invalid token',
      schema: {
        example: { success: false, statusCode: 401, message: 'Unauthorized' },
      },
    } as ApiResponseOptions,
    forbidden: {
      status: 403,
      description: 'Forbidden - cannot delete another user',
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
