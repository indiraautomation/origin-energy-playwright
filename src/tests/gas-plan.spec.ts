import { test } from '@playwright/test';
import { AddressPage } from '../pages/AddressPage';
import { addresses } from '../utils/test-data/addresses';
import { PdfHandler } from '../pages/PdfHandlerPage';
test('Verify Gas Keyword in PDF', async ({ page }) => {
  
    const addressPage = new AddressPage(page);
    const PdfHandlerPage = new PdfHandler(page);

  await addressPage.goto();  // Navigate to pricing page

  await addressPage.searchAndSelectAddress(addresses.vicGas); // Search and select VIC address
  

  await addressPage.verifyTableDisplayed(); // Verify table is  displayed

  await addressPage.uncheckElectricity(); // Uncheck Electricity checkbox

  await addressPage.verifyTableDisplayed();   // Verify table is still displayed


  // Verify content
   const pdfUrl = await addressPage.getGasPdfUrl();

  // Download PDF, save, and verify keyword GAS
  await PdfHandlerPage.downloadSaveAndVerifyPdf(pdfUrl); // Download, save, and verify PDF content
  
});
