import { NestFactory } from '@nestjs/core';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Request, Response, NextFunction } from 'express';
import { useContainer } from 'class-validator';

import { AppModule } from './app.module';
import { FormatResponseInterceptor } from './core/interceptors/format-response.interceptor';
import { HttpExceptionFilter } from './core/filters/http-exception.filter';
import { DEVELOPMENT, ENV } from './core/constants';

const apiDocumentationCredentials = {
  name: ENV.SWAGGER_USERNAME || '',
  pass: ENV.SWAGGER_PASSWORD || '',
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // OPEN CORS – DEV ONLY
  if (ENV.NODE_ENV === DEVELOPMENT) {
    app.enableCors({
      origin: true,
      credentials: true,
      methods: '*',
      allowedHeaders: '*',
      exposedHeaders: '*',
    });

    app
      .getHttpAdapter()
      .getInstance()
      .use((req: Request, res: Response, next: NextFunction) => {
        if (req.method === 'OPTIONS') {
          res.sendStatus(204);
        } else {
          next();
        }
      });
  }

  app.setGlobalPrefix('smart-job-matcher-worker-api');
  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  app.useGlobalPipes(
    new ValidationPipe({
      forbidUnknownValues: false, // Allow unknown values in DTOs
      transformOptions: {
        enableImplicitConversion: true, // Enable implicit type conversion
      },
      exceptionFactory: (errors: any[]) => {
        // Format validation errors
        const formattedErrors = errors.map((error) => {
          const returnObj: Record<string, any> = {};
          if (!error.constraints) {
            returnObj[error.property] = error.children.map((childError) => {
              const childReturnObj: Record<string, any> = {};
              if (!childError.constraints) {
                childReturnObj[childError.property] = childError.children.map(
                  (childrenError) => {
                    const childrenReturnObj: Record<string, any> = {};
                    childrenReturnObj[childrenError.property] = Object.values(
                      childrenError.constraints
                    ).join(', ');
                    return childrenReturnObj;
                  }
                );
              } else {
                childReturnObj[childError.property] = Object.values(
                  childError.constraints
                ).join(', ');
              }
              return childReturnObj;
            });
          } else {
            returnObj[error.property] = Object.values(error.constraints).join(
              ', '
            );
          }
          return returnObj;
        });
        // Throw BadRequestException with formatted errors
        return new BadRequestException({
          errors: formattedErrors,
          message: 'Validation error',
        });
      },
    })
  );

  app.useGlobalInterceptors(new FormatResponseInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());

  const httpAdapter = app.getHttpAdapter();

  httpAdapter.use(
    '/smart-job-matcher-worker-api/documentation',
    (req: Request, res: Response, next: NextFunction) => {
      function parseAuthHeader(input: string): { name: string; pass: string } {
        const [, encodedPart] = input.split(' ');
        if (!encodedPart) return { name: '', pass: '' };

        const buff = Buffer.from(encodedPart, 'base64');
        const text = buff.toString('ascii');
        const [name, pass] = text.split(':');

        return { name, pass };
      }

      function unauthorizedResponse(): void {
        res.status(401).set('WWW-Authenticate', 'Basic').end();
      }

      if (!req.headers.authorization) {
        return unauthorizedResponse();
      }

      const credentials = parseAuthHeader(req.headers.authorization);

      if (
        credentials.name !== apiDocumentationCredentials.name ||
        credentials.pass !== apiDocumentationCredentials.pass
      ) {
        return unauthorizedResponse();
      }

      next();
    }
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Smart-Job-Matcher-Worker-API Documentation')
    .setDescription(
      'AI-powered job matching platform that analyzes resumes and job descriptions to intelligently recommend the best candidate-job fits'
    )
    .addTag(
      'Auth',
      'This section provides all the information related to authorization in the system.'
    )
    .addTag(
      'Files',
      'This section provides all the information related to file uploads and management in the system.'
    )
    .addTag(
      'Permissions',
      'This section provides all the information related to permissions in the system.'
    )
    .addTag(
      'Project Modules',
      'This section provides all the information related to project modules in the system.'
    )
    .addTag(
      'Role Permissions',
      'This section provides all the information related to role permissions in the system.'
    )
    .addTag(
      'Roles',
      'This section provides all the information related to roles in the system.'
    )
    .addTag(
      'Users',
      'This section provides all the information related to users in the system.'
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        description: `Please enter token in the following format: Bearer <JWT>`,
        name: 'Authorization',
        bearerFormat: 'Bearer',
        scheme: 'Bearer',
        type: 'http',
        in: 'Header',
      },
      'access-token' // This name here is important for matching up with @ApiBearerAuth() in your controller!
    )
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup(
    'smart-job-matcher-worker-api/documentation',
    app,
    document
  );

  await app.listen(ENV.API_PORT || 3096);
}
bootstrap();
