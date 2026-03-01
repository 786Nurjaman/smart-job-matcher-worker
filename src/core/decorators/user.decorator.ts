import type { ExecutionContext } from '@nestjs/common';
import { createParamDecorator, SetMetadata } from '@nestjs/common';

export type AuthUser = {
  name?: string;
  userId: number;
  email?: string;
  phone?: string;
  role?: string;
};
export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const authUser: AuthUser = request.user;
    return authUser;
  }
);

// This decorator is used to allow a route without authentication
export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
