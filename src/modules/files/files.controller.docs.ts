import type {
  ApiBodyOptions,
  ApiOperationOptions,
  ApiResponseOptions,
} from '@nestjs/swagger';

export const UploadImageDocs = {
  operation: {
    summary: 'Upload profile image',
    description: `
      Upload profile image for the authenticated user.

      **Constraints:**
      - Allowed formats: jpg, jpeg, png, webp
      - Max file size: 5 MB
      - Authentication required
      `,
  } as ApiOperationOptions,

  body: {
    required: true,
    description: 'Profile image file to upload',
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'Profile image file (max 5MB)',
        },
      },
      required: ['file'],
    },
  } as ApiBodyOptions,

  responses: {
    success: {
      status: 201,
      description: 'Image uploaded successfully',
      schema: {
        example: {
          success: true,
          statusCode: 201,
          message: 'Image uploaded successfully',
          data: {
            file_name: 'profile-image.png',
            imageUrl:
              'https://cdn.example.com/profile-image/782215996324585.png',
            presignedImageUrl:
              ' https://cdn.example.com/profile-image/782215996324585.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=...',
            uploadedFileName: '782215996324585.png',
          },
        },
      },
    } as ApiResponseOptions,

    unauthorized: {
      status: 401,
      description: 'Unauthorized - missing or invalid token',
      schema: {
        example: {
          success: false,
          statusCode: 401,
          message: 'Unauthorized',
        },
      },
    } as ApiResponseOptions,

    validationError: {
      status: 422,
      description: 'Validation error (invalid file or size exceeded)',
      schema: {
        example: {
          success: false,
          statusCode: 422,
          message: 'File size exceeds 5MB limit',
        },
      },
    } as ApiResponseOptions,

    unsupportedMediaType: {
      status: 415,
      description: 'Unsupported media type',
      schema: {
        example: {
          success: false,
          statusCode: 415,
          message: 'Only image files are allowed',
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
