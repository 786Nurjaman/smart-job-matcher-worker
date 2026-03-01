import { Module } from '@nestjs/common';
import { ProjectModulesService } from './project-modules.service';
import { projectModuleProviders } from './providers/project-modules.providers';
import { ProjectModulesController } from './project-modules.controller';
import { TransactionInterceptor } from '../../core/interceptors/transaction.interceptor';
import { databaseProviders } from '../../core/database/database.providers';

@Module({
  imports: [],
  providers: [
    TransactionInterceptor,
    ProjectModulesService,
    ...databaseProviders,
    ...projectModuleProviders,
  ],
  exports: [ProjectModulesService],
  controllers: [ProjectModulesController],
})
export class ProjectModulesModule {}
