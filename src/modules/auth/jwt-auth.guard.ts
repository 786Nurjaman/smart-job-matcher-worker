import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { AxiosRequestHeaders } from 'axios';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { ENV } from '../../core/constants';
import { IS_PUBLIC_KEY } from '../../core/decorators';
// import { CommonHelper } from '../../core/helpers';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  /**
   * Constructor for the JwtAuthGuard
   * @param jwtService - The JWT service
   * @param reflector - The reflector
   * @param usersService - The users service
   */
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
    private usersService: UsersService
  ) {
    super();
  }
  /**
   * Can activate the JwtAuthGuard
   * @param context - The execution context
   * @returns boolean - True if the route is successfully authenticated, false otherwise
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      // Get the request object
      const request = context.switchToHttp().getRequest();
      // Extract the token from the header
      const encryptedToken = this.extractTokenFromHeader(request);
      // Check if the route is public
      const isPublic = this.reflector.getAllAndOverride<boolean>(
        IS_PUBLIC_KEY,
        [context.getHandler(), context.getClass()]
      );
      // If the route is public and there is no token, return true
      if (isPublic && !encryptedToken) {
        return true;
      } else if (!isPublic && !encryptedToken) {
        // If the route is not public and there is no token, throw an error
        throw new UnauthorizedException();
      }

      // Validate the token
      const validAuthToken = await this.usersService.getUserFromToken(
        encryptedToken
      );
      // If the token is not valid, throw an unauthorized exception
      if (!validAuthToken) {
        throw new UnauthorizedException();
      }
      const token = encryptedToken;

      // Verify the token
      const payload = await this.jwtService.verifyAsync(token, {
        secret: ENV.JWT_SECRET_KEY,
      });

      // Assign the payload to the request object
      request.user = {
        userId: Number(payload.sub),
        email: payload.email,
        phone: payload.phone ?? null,
        role: payload.role,
      };
      return true;
    } catch (error) {
      throw new UnauthorizedException();
    }
  }
  private extractTokenFromHeader(
    request: AxiosRequestHeaders
  ): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
