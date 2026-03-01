import type {
  ApiOperationOptions,
  ApiBodyOptions,
  ApiQueryOptions,
  ApiResponseOptions,
} from '@nestjs/swagger';

export const LoginDocs = {
  operation: {
    summary: 'User Authentication and Token Generation',
    description: `Authenticates a user using their email and password credentials.
    Upon successful authentication:
    - Generates a JWT access token
    - Returns user profile information
    - Establishes a new session
    - Records login IP address (optional)
    
    The access token should be included in subsequent requests in the Authorization header as a Bearer token.
    
    Note: Multiple failed login attempts will be recorded in the system.`,
  } as ApiOperationOptions,

  body: {
    description: 'User login credentials',
    schema: {
      type: 'object',
      required: ['email', 'password'],
      properties: {
        email: {
          type: 'string',
          format: 'email',
          example: 'owner-smartjobmatcher@yopmail.com',
          description: 'Valid email address of the user',
        },
        password: {
          type: 'string',
          example: 'Abcd@1234',
          description: 'User password',
        },
        ip: {
          type: 'string',
          example: '192.168.1.1',
          description: 'Client IP address (optional)',
        },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 201,
      description: 'User successfully authenticated',
      schema: {
        example: {
          success: true,
          statusCode: 201,
          message: 'Login successful',
          access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        },
      },
    } as ApiResponseOptions,
    invalidCredentials: {
      status: 401,
      description: 'Invalid credentials',
      schema: {
        example: {
          success: false,
          statusCode: 401,
          message: 'Invalid email or password',
          error: 'Not Acceptable',
        },
      },
    } as ApiResponseOptions,
    userNotFound: {
      status: 404,
      description: 'User not found',
      schema: {
        example: {
          success: false,
          statusCode: 404,
          message: 'User not found',
          error: 'Not Found',
        },
      },
    } as ApiResponseOptions,
    passwordExpired: {
      status: 400,
      description: 'Password expired',
      schema: {
        example: {
          success: false,
          statusCode: 400,
          message: 'Password has expired. Please reset your password.',
          error: 'Bad Request',
        },
      },
    } as ApiResponseOptions,
  },
};

export const LogoutDocs = {
  operation: {
    summary: 'User Logout',
    description: `Logs out the currently authenticated user by:
    - Invalidating the current JWT access token
    - Terminating the user's active session
    - Clearing associated session data
    
    Requires a valid JWT token in the Authorization header as a Bearer token.
    After successful logout, the token will no longer be valid for future requests.`,
  } as ApiOperationOptions,
  responses: {
    success: {
      status: 201,
      description: 'User successfully logged out',
      schema: {
        example: {
          status: true,
          statusCode: 201,
          message: 'User logged out successfully',
        },
      },
    } as ApiResponseOptions,
    unauthorized: {
      status: 401,
      description: 'Unauthorized - Invalid or missing authentication token',
      schema: {
        example: {
          success: false,
          statusCode: 401,
          message: 'Unauthorized access',
          error: 'Unauthorized',
        },
      },
    } as ApiResponseOptions,
    notFound: {
      status: 404,
      description: 'Not Found - Token not found or already logged out',
      schema: {
        example: {
          success: false,
          statusCode: 404,
          message: 'Token not found or already logged out',
          error: 'Not Found',
        },
      },
    } as ApiResponseOptions,
  },
};

export const ValidateTokenDocs = {
  operation: {
    summary: 'Validate JWT Access Token',
    description:
      'Checks whether the provided JWT access token is valid and returns basic authenticated user information. Useful for client-side token health checks and session validation.',
  } as ApiOperationOptions,
  responses: {
    success: {
      status: 200,
      description: 'Token valid',
      schema: {
        example: {
          success: true,
          statusCode: 200,
          message: 'Token valid',
          data: {
            auth: {
              userId: 123,
              email: 'john.doe@example.com',
              phone: '7896541230',
              role: 'CUSTOMER',
            },
          },
        },
      },
    } as ApiResponseOptions,
    unauthorized: {
      status: 401,
      description: 'Invalid or expired token',
      schema: {
        example: {
          success: false,
          statusCode: 401,
          message: 'Invalid or expired token',
          error: 'Unauthorized',
        },
      },
    } as ApiResponseOptions,
  },
};

export const ChangePasswordDocs = {
  operation: {
    summary: 'Change user password',
    description:
      'Allows an authenticated user to change their password. The request must include the current password and the new password (and confirmation).\n\n' +
      'Rules:\n' +
      '- `password` must be at least 8 characters.\n' +
      '- `confirm_password` must match `password`.\n' +
      "- The `id` should correspond to the authenticated user unless the caller has elevated permissions to change other users' passwords.\n\n" +
      'Security:\n' +
      '- Requires a valid Bearer token.\n\n' +
      'Errors:\n' +
      '- 400: validation failure (e.g., password too short or mismatch)\n' +
      '- 401: unauthorized (invalid or missing token)\n' +
      "- 403: forbidden (insufficient permissions to change another user's password)\n" +
      '- 404: user not found\n' +
      '- 409: current password incorrect\n',
  } as ApiOperationOptions,

  body: {
    description: 'Password change payload',
    schema: {
      type: 'object',
      required: ['id', 'current_password', 'password', 'confirm_password'],
      properties: {
        id: { type: 'number', example: 123 },
        current_password: { type: 'string', example: 'OldP@ssw0rd' },
        password: { type: 'string', example: 'NewStr0ngP@ss' },
        confirm_password: { type: 'string', example: 'NewStr0ngP@ss' },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 201,
      description: 'Password changed successfully',
      schema: {
        example: {
          success: true,
          statusCode: 201,
          message: 'Password updated',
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
          errors: { password: 'too short' },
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
      description: 'Forbidden - insufficient permissions',
      schema: {
        example: { success: false, statusCode: 403, message: 'Forbidden' },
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
      description: 'Conflict - current password incorrect',
      schema: {
        example: {
          success: false,
          statusCode: 409,
          message: 'Current password is incorrect',
        },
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

export const ForgotPasswordDocs = {
  operation: {
    summary: 'Request password reset',
    description: `Initiates a password reset process for a user by their email address.
    Upon successful request:
    - Generates a password reset token
    - Sends password reset link/token to the user's email
    - Token is valid for a limited time (typically 24-48 hours)
    
    The user will receive an email with instructions to reset their password.
    No authentication is required for this endpoint.`,
  } as ApiOperationOptions,

  body: {
    description: 'Email address for password reset',
    schema: {
      type: 'object',
      required: ['email'],
      properties: {
        email: {
          type: 'string',
          format: 'email',
          example: 'john.doe@example.com',
          description: 'Registered email address',
        },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 201,
      description: 'Password reset email sent successfully',
      schema: {
        example: {
          success: true,
          statusCode: 201,
          message: 'Password reset email sent. Please check your inbox.',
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
          errors: { email: 'must be a valid email' },
        },
      },
    } as ApiResponseOptions,
    userNotFound: {
      status: 404,
      description: 'User not found',
      schema: {
        example: {
          success: false,
          statusCode: 404,
          message: 'User with this email not found',
        },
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

export const ResetPasswordDocs = {
  operation: {
    summary: 'Reset password with security key',
    description: `Completes the password reset process using a security key received via email.
    This endpoint is used after the user has requested a password reset and received a security key.
    
    The security key is typically sent in an email and is valid for a limited time (24-48 hours).
    Rules:
    - Password must be at least 8 characters.
    - Confirm password must match the new password.
    - Security key must be valid and not expired.
    
    Upon successful reset:
    - User's password is updated
    - Security key is invalidated
    - User can login with the new password.`,
  } as ApiOperationOptions,

  body: {
    description: 'Password reset payload with security key',
    schema: {
      type: 'object',
      required: ['security_key', 'password', 'confirm_password'],
      properties: {
        security_key: {
          type: 'string',
          example: 'abc123def456ghi789jkl',
          description: 'Security key received in password reset email',
        },
        password: {
          type: 'string',
          example: 'NewStr0ngP@ss',
          description: 'New password (minimum 8 characters)',
        },
        confirm_password: {
          type: 'string',
          example: 'NewStr0ngP@ss',
          description: 'Confirm new password (must match password)',
        },
      },
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 200,
      description: 'Password reset successfully',
      schema: {
        example: {
          success: true,
          statusCode: 200,
          message: 'Password has been reset successfully',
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
          errors: {
            password: 'Password must be longer than or equal to 8 characters',
            confirm_password: 'Your password and confirm password do not match',
          },
        },
      },
    } as ApiResponseOptions,
    invalidSecurityKey: {
      status: 401,
      description: 'Invalid or expired security key',
      schema: {
        example: {
          success: false,
          statusCode: 401,
          message: 'Invalid or expired security key',
        },
      },
    } as ApiResponseOptions,
    userNotFound: {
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

export const CheckForgotPasswordSecurityKeyDocs = {
  operation: {
    summary: 'Check forgot password security key',
    description: `Validates the forgot password security key (password_verification_code) received via email.
    - If the security key is valid and not older than 24 hours, returns success.
    - If the security key is invalid or not found, returns 404.
    - If the security key is older than 24 hours, returns 406 (expired).
    No authentication is required.`,
  } as ApiOperationOptions,

  query: {
    name: 'security_key',
    required: true,
    description:
      'Security key (password_verification_code) from the reset password link',
    schema: {
      type: 'string',
      example:
        'am9obkBleGFtcGxlLmNvbXx8fDIwMjUtMDItMTFUMTI6MDA6MDBafHx8UkVTRVRfUEFTU1dPUkQ=',
    },
  } as ApiQueryOptions,

  responses: {
    success: {
      status: 200,
      description: 'Link is valid',
      schema: {
        example: {
          success: true,
          statusCode: 200,
          message: 'Link is valid',
        },
      },
    } as ApiResponseOptions,
    invalid: {
      status: 404,
      description: 'Invalid link',
      schema: {
        example: {
          success: false,
          statusCode: 404,
          message: 'Invalid link',
        },
      },
    } as ApiResponseOptions,
    expired: {
      status: 406,
      description: 'Link expired (more than 24 hours)',
      schema: {
        example: {
          success: false,
          statusCode: 406,
          message:
            'Link has expired. Please request a new password reset link.',
        },
      },
    } as ApiResponseOptions,
    validationError: {
      status: 400,
      description: 'Validation error (e.g. empty security_key)',
      schema: {
        example: {
          success: false,
          statusCode: 400,
          message: 'Validation error',
          errors: { security_key: 'Security key should not be empty' },
        },
      },
    } as ApiResponseOptions,
  },
};
