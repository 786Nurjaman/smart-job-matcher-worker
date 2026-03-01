import { PDFSheetConfig, SheetConfig } from './export.interface';

export const DEFAULT_SHEET_CONFIG: SheetConfig = {
  name: '_Report', // Optional filename
  data: [],
};

export const DEFAULT_PDF_SHEET_CONFIG: PDFSheetConfig = {
  name: '_ReportPDF',
  size: 'A4', // A3 | A4 ....
  margin: 30, // Increased margin for better look
  layout: 'portrait', //'landscape' ~ [rows > 5] | 'portrait'
  font: 'Helvetica',
  fontHeader: 'Helvetica-Bold',
  fontSize: 10, // Slightly smaller font for more columns
  marginBottomHeader: 15,
  colW: 80,
  colH: 25,
  rowW: 80,
  rowH: 20,
  align: 'left', //'left' | 'center' | 'right',
  data: [],
};

