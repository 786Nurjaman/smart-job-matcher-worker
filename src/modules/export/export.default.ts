import { Injectable } from '@nestjs/common';
import { DEFAULT_SHEET_CONFIG, DEFAULT_PDF_SHEET_CONFIG } from './export.const';
import { SheetConfig, PDFSheetConfig } from './export.interface';

@Injectable()
export class ExportDefs {
  createSheet(config: Partial<SheetConfig> = {}): SheetConfig {
    return { ...DEFAULT_SHEET_CONFIG, ...config };
  }

  createPDFSheet(config: Partial<PDFSheetConfig> = {}): PDFSheetConfig {
    return { ...DEFAULT_PDF_SHEET_CONFIG, ...config };
  }
}
