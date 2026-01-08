import { Page, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import pdfParse from 'pdf-parse';

export class PdfHandler {
  constructor(private readonly page: Page) {}

  async downloadSaveAndVerifyPdf(pdfUrl: string): Promise<void> {
    const response = await this.page.request.get(pdfUrl);
    expect(response.ok(), 'PDF download failed').toBeTruthy();

    const buffer = await response.body();

    // Save PDF to project downloads folder
    const downloadDir = path.resolve(process.cwd(), 'downloads');
    fs.mkdirSync(downloadDir, { recursive: true });
    const filePath = path.join(downloadDir, 'gas-plan.pdf');
    fs.writeFileSync(filePath, buffer);

    console.log(`✅ PDF saved at: ${filePath}`);

    // Verify PDF contains the keyword 'GAS'
    const pdfData = await pdfParse(buffer);
    const pdfText = pdfData.text.toUpperCase();

    expect(pdfText, 'PDF does not contain GAS keyword').toContain('GAS');
    console.log('✅ PDF contains keyword: GAS');
  }
}
