import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { roleProviders } from './providers/roles.providers';
import { RolesController } from './roles.controller';
import { TransactionInterceptor } from '../../core/interceptors/transaction.interceptor';
import { databaseProviders } from '../../core/database/database.providers';

@Module({
  imports: [],
  providers: [
    TransactionInterceptor,
    RolesService,
    ...databaseProviders,
    ...roleProviders,
  ],
  exports: [RolesService],
  controllers: [RolesController],
})
export class RolesModule {}
