import { Module } from '@nestjs/common';
import { RolePermissionsService } from './role-permissions.service';
import { rolePermissionProviders } from './providers/role-permissions.providers';
import { RolePermissionsController } from './role-permissions.controller';
import { TransactionInterceptor } from '../../core/interceptors/transaction.interceptor';
import { databaseProviders } from '../../core/database/database.providers';

@Module({
  imports: [],
  providers: [
    TransactionInterceptor,
    RolePermissionsService,
    ...databaseProviders,
    ...rolePermissionProviders,
  ],
  exports: [RolePermissionsService],
  controllers: [RolePermissionsController],
})
export class RolePermissionsModule {}
