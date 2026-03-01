import { Module } from '@nestjs/common';
import { ExportService } from './export.service';
import { ExportDefs } from './export.default';

@Module({
  providers: [ExportService, ExportDefs],
  exports: [ExportService, ExportDefs],
})
export class ExportModule {}
