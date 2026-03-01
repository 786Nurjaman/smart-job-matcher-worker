export interface SheetConfig {
  name: string;
  data: Record<string, any>[];
}

export interface PDFSheetConfig {
  name: string;
  size: 'A4' | 'A3' | 'Letter';
  margin: number;
  layout: 'portrait' | 'landscape';
  font: string;
  fontHeader: string;
  fontSize: number;
  marginBottomHeader: number;
  colW: number;
  colH: number;
  rowW: number;
  rowH: number;
  align: 'left' | 'right' | 'center';
  data: Record<string, any>[];
}
