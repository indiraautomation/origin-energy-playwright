Project Name: OriginEnergy PDF Automation
-----------------------------------------

Overview:
---------
This project automates the verification of gas plan PDFs from Origin Energy's pricing page using Playwright.
It performs the following tasks:
1. Navigates to the Origin Energy pricing page.
2. Searches and selects an address from test data.
3. Verifies that the pricing plans table is visible.
4. Unchecks the electricity checkbox if checked.
5. Downloads the Gas plan PDF.
6. Saves the PDF locally.
7. Verifies that the PDF contains the keyword "GAS".

Folder Structure:
-----------------
src/
  pages/
    AddressPage.ts       - Page object for interacting with the pricing page.
    PdfHandlerPage.ts    - Page object for downloading and verifying PDFs.
  tests/
    gas-plan.spec.ts     - Test script to verify Gas plan PDF functionality.
  utils/
    test-data/
      addresses.ts       - Test data for addresses.

downloads/              - Folder where downloaded PDFs are saved.

Setup Instructions:
-------------------
1. Ensure Node.js is installed (v18+ recommended).
2. Install dependencies:
   npm install
3. Install Playwright browsers:
   npx playwright install
4. Run tests:
   npx playwright test
   - To run on a specific browser, use:
     npx playwright test --project=chromium
     npx playwright test --project=firefox
   - To run with a single worker (useful for Firefox):
     npx playwright test --workers=1
    - To run Parallely:
     npx playwright test  ( runs for chromium, firefox and webkit)

Configuration:
--------------
- playwright.config.ts:
  - baseURL: Set to https://www.originenergy.com.au
  - timeout: Set test timeout (default 60000ms)
  - headless: false (for visual debugging)

Notes:
------
- PDFs are downloaded to the 'downloads' folder in the project root.
- The PDF verification is case-insensitive and looks for the keyword "GAS".

Dependencies:
-------------
- Playwright
- Node.js (fs, path)
- pdf-parse version 1.1


