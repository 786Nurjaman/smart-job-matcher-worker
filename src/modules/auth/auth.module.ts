import { Global, Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from '../users/users.module';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy';
import { ENV, JWT_TOKEN_EXPIRATION } from '../../core/constants';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { authTokenProviders } from './providers/auth-token.providers';
import { databaseProviders } from '../../core/database/database.providers';
import { ActivitiesModule } from '../activities/activities.module';

@Global()
@Module({
  imports: [
    UserModule,
    ActivitiesModule,
    PassportModule,
    JwtModule.register({
      secret: ENV.JWT_SECRET_KEY,
      signOptions: { expiresIn: JWT_TOKEN_EXPIRATION },
    }),
    CacheModule.register({ ttl: 60, max: 100 }),
  ],
  providers: [
    AuthService,
    LocalStrategy,
    JwtStrategy,
    ...databaseProviders,
    ...authTokenProviders,
  ],
  controllers: [AuthController],
  exports: [AuthService, UserModule, JwtModule],
})
export class AuthModule {}
