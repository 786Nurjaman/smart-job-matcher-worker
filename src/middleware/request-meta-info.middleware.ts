import * as os from 'os';
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

export interface IRequestMetaInfo {
  ip: string;
  userAgent?: string;
  platform: string;
  hostname: string;
  [key: string]: unknown;
}

@Injectable()
export class RequestMetaInfoMiddleware implements NestMiddleware {
  use(
    req: Request & { metaInfo?: IRequestMetaInfo },
    _res: Response,
    next: NextFunction
  ): void {
    const forwarded = req.headers['x-forwarded-for'];
    const ipRaw =
      (typeof forwarded === 'string'
        ? forwarded.split(',')[0]?.trim()
        : forwarded?.[0]?.trim()) || req.ip;
    req.metaInfo = {
      ip: ipRaw ?? '',
      userAgent: req.headers['user-agent'] as string | undefined,
      platform: os.platform(),
      hostname: os.hostname(),
    };
    next();
  }
}

export type RequestWithMetaInfo = Request & { metaInfo?: IRequestMetaInfo };
