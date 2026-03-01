import { Injectable } from '@nestjs/common';
import * as fastCsv from 'fast-csv';
import * as ExcelJS from 'exceljs';
import PDFDocument = require('pdfkit');
import { Response } from 'express';
import { Readable } from 'stream';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class ExportService {
  /**
   * Generates a CSV file as a Buffer from an array of objects.
   * @param data - The data to export.
   * @returns CSV file as a Buffer.
   */
  async generateCSV(
    sheet: { name?: string; data?: Record<string, any>[] },
    res: Response
  ): Promise<void> {
    if (!sheet?.data || sheet?.data.length === 0) {
      res.status(400).send('No data available for export.');
      return;
    }

    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${sheet.name ?? 'export'}.csv`
    );
    res.setHeader('Content-Type', 'text/csv');

    const csvStream = fastCsv.format({ headers: true });
    const chunks: Buffer[] = [];
    const data = sheet?.data ?? [];

    return new Promise((resolve, reject) => {
      const stream = new Readable({
        read() {
          data.forEach((row) => csvStream.write(row));
          csvStream.end();
        },
      });

      stream
        .pipe(csvStream)
        .on('data', (chunk) => chunks.push(chunk))
        .on('end', () => {
          res.send(Buffer.concat(chunks as any)); // Send response
          resolve();
        })
        .on('error', (err) => reject(err));
    });
  }

  /**
   * Generates an Excel file and sends it as a response.
   * @param sheet - The sheet to export.
   * @param res - Express response object.
   */
  async generateExcel(
    sheet: { name?: string; data?: Record<string, any>[] },
    res: Response
  ): Promise<void> {
    if (!sheet?.data || sheet?.data.length === 0) {
      res.status(400).send('No data available for export.');
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(sheet.name);
    const data = sheet?.data ?? [];

    worksheet.columns = Object.keys(data[0]).map((key) => ({
      header: key.toUpperCase(),
      key: key,
      width: 20,
    }));

    data.forEach((row) => worksheet.addRow(row));

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${sheet.name ?? 'Export'}.xlsx`
    );

    await workbook.xlsx.write(res);
    res.end();
  }

  /**
   * Generates a PDF file and sends it as a response.
   * @param sheet - The data and config to export.
   * @param res - Express response object.
   */
  async generatePDF(
    sheet: {
      name: string;
      size: string;
      margin: number;
      layout: string; //'landscape' | 'portrait'
      font: string;
      fontHeader: string;
      fontSize: number;
      marginBottomHeader: number;
      colW: number;
      colH: number;
      rowW: number;
      rowH: number;
      align: string; //'left' | 'center' | 'right'
      data: Record<string, any>[];
    },
    res: Response
  ): Promise<void> {
    if (!sheet?.data || sheet?.data.length === 0) {
      res.status(400).send('No data available for export.');
      return;
    }

    const fontsDir = path.join(__dirname, 'fonts');
    const getFontPath = (fontName: string) => {
      // Standard PDF fonts
      const standardFonts = [
        'Courier',
        'Courier-Bold',
        'Courier-Oblique',
        'Courier-BoldOblique',
        'Helvetica',
        'Helvetica-Bold',
        'Helvetica-Oblique',
        'Helvetica-BoldOblique',
        'Times-Roman',
        'Times-Bold',
        'Times-Italic',
        'Times-BoldItalic',
        'Symbol',
        'ZapfDingbats',
      ];

      if (standardFonts.includes(fontName)) {
        return fontName;
      }

      const fontFile = fontName.endsWith('.ttf') ? fontName : `${fontName}.ttf`;
      const fullPath = path.join(fontsDir, fontFile);

      if (!fs.existsSync(fullPath)) {
        console.warn(
          `Font file "${fontFile}" is missing. Falling back to Helvetica.`
        );
        return 'Helvetica';
      }
      return fullPath;
    };

    // Use the function to get correct paths
    const fontPath = getFontPath(sheet.font);
    const fontHeaderPath = getFontPath(sheet.fontHeader);

    const headers = Object.keys(sheet.data[0]);
    const itemIndexSize = headers.length;
    // Switch to landscape if many columns
    const isLandscape = sheet.layout === 'landscape' || itemIndexSize > 6;

    const doc = new PDFDocument({
      margin: sheet.margin,
      size: sheet.size,
      layout: isLandscape ? 'landscape' : 'portrait',
      bufferPages: true,
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${sheet.name}.pdf`
    );

    doc.pipe(res);

    // Set Title
    doc
      .font(fontHeaderPath)
      .fontSize(sheet.fontSize + 4)
      .fillColor('#333333')
      .text(sheet.name ?? 'Exported Data', {
        align: sheet.align as 'left' | 'center' | 'justify' | 'right',
      })
      .moveDown(1.5);

    // Calculate Dynamic Column Width
    const pageWidth =
      doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const columnWidth = Math.max(pageWidth / headers.length, sheet.colW);

    const startX = doc.page.margins.left;
    let startY = doc.y;

    const drawHeader = (y: number) => {
      doc.rect(startX, y - 5, pageWidth, sheet.colH + 10).fill('#f3f4f6');
      doc.fillColor('#1f2937').font(fontHeaderPath).fontSize(sheet.fontSize);

      headers.forEach((header, index) => {
        const xPos = startX + index * columnWidth;
        doc.text(header.replace(/[_]/g, ' ').toUpperCase(), xPos + 5, y, {
          width: columnWidth - 10,
          align: sheet.align as 'left' | 'center' | 'justify' | 'right',
        });
      });
      return y + sheet.colH + sheet.marginBottomHeader;
    };

    // Draw initial Header
    startY = drawHeader(startY);

    // Draw Data Rows
    sheet.data.forEach((row, rowIndex) => {
      // Calculate max height for this row
      let maxRowHeight = sheet.rowH;
      const padding = 10;
      const cellWidth = columnWidth - padding;

      headers.forEach((header) => {
        const text = row[header]?.toString() || '';
        doc.font(fontPath).fontSize(sheet.fontSize - 1);
        const textHeight = doc.heightOfString(text, { width: cellWidth });
        maxRowHeight = Math.max(maxRowHeight, textHeight + 8);
      });

      // Page Break Check (Conservative)
      const bottomLimit = doc.page.height - doc.page.margins.bottom - 40;
      if (startY + maxRowHeight > bottomLimit) {
        doc.addPage({
          size: sheet.size,
          layout: isLandscape ? 'landscape' : 'portrait',
        });
        startY = doc.page.margins.top;
        startY = drawHeader(startY);
      }

      // Alternating Row Background
      if (rowIndex % 2 === 1) {
        doc.rect(startX, startY - 4, pageWidth, maxRowHeight).fill('#f9fafb');
      }

      // Draw Cells
      headers.forEach((header, index) => {
        const xPos = startX + index * columnWidth + 5;
        const text = row[header]?.toString() || '';

        doc.fillColor('#374151').font(fontPath).fontSize(sheet.fontSize - 1);
        doc.text(text, xPos, startY, {
          width: cellWidth,
          align: sheet.align as 'left' | 'center' | 'justify' | 'right',
        });
      });

      startY += maxRowHeight;
    });

    doc.end();
  }
}

