import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 60000,
  testDir: './src/tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    
    baseURL: 'https://www.originenergy.com.au',
    trace: 'on-first-retry',
     screenshot: 'only-on-failure', 
    video: 'retain-on-failure',    
    headless: true,   
    acceptDownloads: true,
  },
  


  /* Configure projects for major browsers */
  projects: [
  {
    name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Move prefs here if the global 'use' block still throws a TS error
        launchOptions: {
        // @ts-ignore - This fixes the 'prefs does not exist' error
        prefs: {
          'download.prompt_for_download': false,
          'plugins.always_open_pdf_externally': true,
          'download.default_directory': './downloads',
        },
        args: [
    '--disable-pdf-material-ui',  // Disable PDF viewer
    '--disable-features=PdfOopif', // Disable OOPIF (Out-of-Process PDF Viewer)
  ],
        },
      },
    },
  
  {
   name: 'firefox',
   use: {
     ...devices['Desktop Firefox'],
     
  },
 },
 // {
   // name: 'webkit',
   // use: {
   //   ...devices['Desktop Safari'],
     // headless: true, 
 //   },
 // },
],
});
