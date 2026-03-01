import { Module } from '@nestjs/common';
import { FilesService } from './files.service';
import { FilesController } from './files.controller';
import { TransactionInterceptor } from '../../core/interceptors/transaction.interceptor';
import { databaseProviders } from '../../core/database/database.providers';
import { HttpModule } from '@nestjs/axios';
@Module({
  imports: [HttpModule],
  providers: [TransactionInterceptor, FilesService, ...databaseProviders],
  exports: [FilesService],
  controllers: [FilesController],
})
export class FilesModule {}
