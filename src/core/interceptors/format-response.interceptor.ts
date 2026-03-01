import {
  CallHandler,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { catchError, map, Observable, throwError } from 'rxjs';
import { COLOR } from '../constants';

/**
 * Interceptor that formats responses and handles errors.
 */
@Injectable()
export class FormatResponseInterceptor implements NestInterceptor {
  /**
   * Intercepts the request, formats the response, and handles errors.
   * @param context - The execution context.
   * @param next - The call handler to handle the request.
   * @returns An observable of the response or error.
   */
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    // Handle the request and format the response or error
    return next.handle().pipe(
      // Format successful responses
      map((res: unknown) => this.responseHandler(res, context)),
      // Handle and format errors
      catchError((err: any) => {
        this.errorHandler(err, context);
        // Rethrow the original exception so exception filter can log it
        return throwError(() => err);
      })
    );
  }
  /**
   * Handles and formats errors before sending the response.
   * @param exception - The exception thrown (can be HttpException or any other error).
   * @param context - The execution context.
   * @returns void – writes the formatted error response directly to the HTTP response object.
   */
  private errorHandler(exception: any, context: ExecutionContext) {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();

    // Handle HttpException
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const errorObj = exception.getResponse();
      const message =
        typeof errorObj === 'object' && errorObj?.['message']
          ? errorObj['message']
          : exception.message || 'An error occurred';

      // Format the error response
      response.status(status).json({
        status: false,
        statusCode: status,
        message: Array.isArray(message) ? message.join(', ') : message,
        errors:
          errorObj && typeof errorObj === 'object' && errorObj['errors']
            ? errorObj['errors']
            : [],
        data: {},
      });
      return;
    }

    // Handle non-HTTP exceptions
    const message = exception?.message || 'Internal server error';
    const status = HttpStatus.INTERNAL_SERVER_ERROR;

    // Log the error for debugging
    console.error('Unhandled exception:', exception);

    response.status(status).json({
      status: false,
      statusCode: status,
      message: message,
      errors: [],
      data: {},
    });
  }
  /**
   * Formats the response before sending it.
   * @param res - The response object.
   * @param context - The execution context.
   * @returns The formatted response object.
   */
  private responseHandler(res: HttpException | any, context: ExecutionContext) {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest();
    const response = ctx.getResponse();

    // If headers are already sent, return the response as is (for export response stream)
    if (response.headersSent) {
      return res;
    }

    const statusCode = response.statusCode;
    // Extract message from the response and remove it from the payload
    const message = res?.message || 'Success';
    if (res && res.message) {
      delete res.message;
    }

    const now = new Date();
    const currentDateTime = now.toLocaleString();

    // Correct method & URL
    const method = request.method;
    const url = request.originalUrl || request.url;

    console.warn(
      COLOR.green(
        `${currentDateTime}: ${method} ${url} - ${statusCode} - ${message}`
      )
    );
    // Format the successful response
    return {
      status: true,
      statusCode,
      message,
      errors: [],
      data: res,
    };
  }
}
