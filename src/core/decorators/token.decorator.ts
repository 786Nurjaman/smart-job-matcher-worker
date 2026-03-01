import type { ExecutionContext } from '@nestjs/common';
import { createParamDecorator } from '@nestjs/common';
import { NUMBERS } from '../constants';

export const Token = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const auth = request.headers.authorization;
    if (!auth || typeof auth !== 'string') {
      return undefined;
    }
    const trimmed = auth.trim();
    if (!trimmed) {
      return undefined;
    }
    // Accept both "Bearer <token>" (case-insensitive) and a bare token (no scheme).
    // Be robust to extra spaces and reject non-Bearer schemes.
    const match = /^Bearer\s+(\S+)$/i.exec(trimmed);
    if (match) {
      return match[NUMBERS.ONE];
    }
    // If there is whitespace but no Bearer scheme (e.g., "Basic abc"), do not accept.
    if (/\s/.test(trimmed)) {
      return undefined;
    }
    // Guard against "Bearer" with no token provided.
    if (trimmed.toLowerCase() === 'bearer') {
      return undefined;
    }
    return trimmed;
  }
);
