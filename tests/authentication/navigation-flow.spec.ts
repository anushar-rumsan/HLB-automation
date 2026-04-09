// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';

test.describe('Authentication and Access', () => {
  test('Authentication Flow Navigation', async ({ 
    page,
    landingPage,
    walletLoginPage 
  }) => {
    // Navigate to landing page first
    await landingPage.navigate();
    await landingPage.clickWalletLogin();
    await walletLoginPage.verifyPageLoaded();
    
    // 1. From wallet restoration page, click 'back' button
    await walletLoginPage.goBack();
    
    // Verify user is navigated back to landing page
    await expect(page).toHaveURL('https://events-dev.hamrolifebank.com/landing');
    await landingPage.verifyPageLoaded();
    
    // Navigate back to wallet login page
    await landingPage.clickWalletLogin();
    
    // 2. From wallet restoration page, click 'Cancel' button
    await walletLoginPage.clickCancel();
    
    // Verify appropriate action (form cleared or navigation)
    await expect(page).toHaveURL(/landing|restore-wallet/);
    
    // 3. Use browser back/forward buttons during authentication flow
    await landingPage.navigate();
    await landingPage.clickWalletLogin();
    
    // Use browser back button
    await page.goBack();
    await expect(page).toHaveURL(/landing/);
    
    // Use browser forward button
    await page.goForward();
    await expect(page).toHaveURL(/restore-wallet/);
    
    // Verify navigation works correctly without breaking application state
    await walletLoginPage.verifyPageLoaded();
  });
});