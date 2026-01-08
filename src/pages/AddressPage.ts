import { Page, Locator, expect } from '@playwright/test';
 

export class AddressPage  {
  //  Page object properties
  readonly page: Page;
  readonly addressInput: Locator;
  readonly table: Locator;
  readonly gasFactSheetLink: Locator;
  readonly electricityCheckbox: Locator;
  readonly addressResults: Locator



  constructor(page: Page) {
    this.page = page;
    // ----- Initialize locators ---------

    this.addressInput = page.locator('//input[@id="address-lookup"]');
    this.table = page.locator('//table[@data-id="table"]').first();
    this.gasFactSheetLink = page.locator('[data-id="energy-fact-sheet-Origin Basic-gas"]').first();
    this.electricityCheckbox = page.getByRole('checkbox', { name: 'Electricity' });
    this.addressResults = page.locator('[role="option"]').first();

  }
 
  
 
  // -------- Actions --------

  // Navigate to Web Page ( Baseurl + /pricing.html )
  async goto() {

    await this.page.goto('/pricing.html');

  }

  // Enter an address and select the first suggestion from the dropdown.

  async searchAndSelectAddress(address: string) {
    
    await this.addressInput.click();
    await this.addressInput.fill(address); // fill th address from the test-data
    await this.addressResults.waitFor();
    await this.addressResults.click();

  }

  // Verify if the table is displayed
  async verifyTableDisplayed() {
    
    await this.table.scrollIntoViewIfNeeded();
    await expect(this.table).toBeVisible();

  }

  // Uncheck Electricity checkbox
  async uncheckElectricity() {

    await this.scrollToTop(); 
    if (await this.electricityCheckbox.isChecked()) {
  await this.electricityCheckbox.uncheck();

}  
  }

  // Verify table is still visible
  async verifyTableStillVisible() {

    const tableStillVisible = await this.table.isVisible();
    expect(tableStillVisible).toBeTruthy();
  }

   
// Click on one of the plans and it opens a new tab with the PDF link
    async getGasPdfUrl(): Promise<string> {
  const pdfUrl = await this.gasFactSheetLink.getAttribute('href');

  if (!pdfUrl) {
    throw new Error('Could not find PDF href attribute');
  }

  return pdfUrl; 
    }

    // Scroll to top helper method
     async scrollToTop() {
  await this.page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

  }