import {
  Module,
  NestModule,
  MiddlewareConsumer,
  RequestMethod,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppService } from './app.service';
import { DatabaseModule } from './core/database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/users/users.module';
import { FilesModule } from './modules/files/files.module';
import { RolesModule } from './modules/roles/roles.module';
import { PermissionsModule } from './modules/permissions/permissions.module';
import { RolePermissionsModule } from './modules/role-permissions/role-permissions.module';
import { ProjectModulesModule } from './modules/project-modules/project-modules.module';
import { ActivitiesModule } from './modules/activities/activities.module';

import { RequestMetaInfoMiddleware } from './middleware';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    AuthModule,
    UserModule,
    FilesModule,
    RolesModule,
    PermissionsModule,
    RolePermissionsModule,
    ProjectModulesModule,
    ActivitiesModule
  ],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(RequestMetaInfoMiddleware).forRoutes(
      { path: 'auth/login', method: RequestMethod.POST }
    );
  }
}
