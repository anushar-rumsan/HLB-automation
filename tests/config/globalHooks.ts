import { test as base, expect } from '@playwright/test';

// Global test configuration and hooks
export const test = base.extend({});

// Global beforeEach hook
test.beforeEach(async ({ page }, testInfo) => {
  // Configure page settings for all tests
  await page.setExtraHTTPHeaders({
    'Accept-Language': 'en-US,en;q=0.9'
  });
  
  // Set default timeouts
  page.setDefaultTimeout(30000);
  page.setDefaultNavigationTimeout(30000);
  
  // Log test start
  console.log(`Starting test: ${testInfo.title}`);
  
  // Set viewport for consistent testing (unless overridden)
  if (!testInfo.project.use?.viewport) {
    await page.setViewportSize({ width: 1280, height: 720 });
  }
  
  // Handle uncaught exceptions gracefully in tests
  page.on('pageerror', (error) => {
    console.error('Page error:', error.message);
  });
  
  // Log console errors for debugging
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      console.error('Console error:', msg.text());
    }
  });
});

// Global afterEach hook
test.afterEach(async ({ page }, testInfo) => {
  // Log test completion
  console.log(`Completed test: ${testInfo.title} - Status: ${testInfo.status}`);
  
  // Take screenshot on failure for debugging
  if (testInfo.status === 'failed') {
    const screenshot = await page.screenshot({ 
      path: `test-results/screenshots/${testInfo.title.replace(/\s+/g, '-')}-failed.png`,
      fullPage: true 
    });
    await testInfo.attach('screenshot', { body: screenshot, contentType: 'image/png' });
  }
  
  // Clear any local storage/session storage after each test
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
});

// Global beforeAll hook for suite setup
test.beforeAll(async () => {
  console.log('Starting HLB Events test suite');
  
  // Any global setup can go here
  // e.g., database preparation, test data setup, etc.
});

// Global afterAll hook for suite cleanup
test.afterAll(async () => {
  console.log('Completed HLB Events test suite');
  
  // Any global cleanup can go here
  // e.g., database cleanup, file cleanup, etc.
});

export { expect };