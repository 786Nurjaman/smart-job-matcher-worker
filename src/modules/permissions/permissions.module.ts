import { Module } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import { permissionProviders } from './providers/permissions.providers';
import { PermissionsController } from './permissions.controller';
import { TransactionInterceptor } from '../../core/interceptors/transaction.interceptor';
import { databaseProviders } from '../../core/database/database.providers';

@Module({
  imports: [],
  providers: [
    TransactionInterceptor,
    PermissionsService,
    ...databaseProviders,
    ...permissionProviders,
  ],
  exports: [PermissionsService],
  controllers: [PermissionsController],
})
export class PermissionsModule {}
