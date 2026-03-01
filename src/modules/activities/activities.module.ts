import { Module } from '@nestjs/common';
import { ActivitiesService } from './activities.service';
import { ActivitiesController } from './activities.controller';
import { activityProviders } from './providers/activity.providers';
import { databaseProviders } from '../../core/database/database.providers';
import { ExportModule } from '../export/export.module';

@Module({
  imports: [ExportModule],
  providers: [ActivitiesService, ...databaseProviders, ...activityProviders],
  controllers: [ActivitiesController],
  exports: [ActivitiesService],
})
export class ActivitiesModule {}
