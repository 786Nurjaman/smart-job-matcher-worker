import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ENV } from '../../core/constants';
import { IValidateStrategy } from '../../core/interfaces';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: ENV.JWT_SECRET_KEY,
    });
  }

  async validate(payload: IValidateStrategy) {
    return {
      userId: payload.sub,
      email: payload.email,
      phone: payload.phone ?? null,
      role: payload.role,
    };
  }
}
