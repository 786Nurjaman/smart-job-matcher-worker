import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { userProviders } from './providers/users.providers';
import { UsersController } from './users.controller';
import { TransactionInterceptor } from '../../core/interceptors/transaction.interceptor';
import { databaseProviders } from '../../core/database/database.providers';
import { HttpModule } from '@nestjs/axios';
@Module({
  imports: [HttpModule],
  providers: [
    TransactionInterceptor,
    UsersService,
    ...databaseProviders,
    ...userProviders,
  ],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UserModule {}
