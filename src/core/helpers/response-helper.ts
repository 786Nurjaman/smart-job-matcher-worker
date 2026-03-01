import {
  NotFoundException,
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
  ConflictException,
  UnprocessableEntityException,
  BadGatewayException,
  NotAcceptableException,
  InternalServerErrorException,
} from '@nestjs/common';

/**
 * A utility class for handling and throwing different types of errors.
 */
export class ResponseHelper {
  /**
   * Throws an appropriate exception based on the provided error type.
   * @param error - An object containing the constructor of the error.
   * @throws The same exception if its type matches a known exception.
   * @throws InternalServerErrorException for unexpected error types.
   */
  static throwError(error: { message: any; constructor?: any; stack?: any }) {
    // Log the unexpected error
    // Determine the type of the error and throw it accordingly
    const knownExceptions = [
      NotFoundException,
      BadRequestException,
      UnauthorizedException,
      ForbiddenException,
      ConflictException,
      UnprocessableEntityException,
      BadGatewayException,
      NotAcceptableException,
    ];

    if (knownExceptions.some((ex) => error instanceof ex)) {
      throw error; // Rethrow known exceptions
    }

    if (error instanceof Error) {
      const err = new InternalServerErrorException(
        'Something went wrong. Please try again later.'
      );

      err.stack = error.stack; // copy stack
      throw err;
    }

    // Throw a generic InternalServerErrorException for unknown cases
    throw new InternalServerErrorException(
      'Something went wrong. Please try again later.'
    );
  }
}
