// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';

test.describe('Authentication and Access', () => {
  test('Wallet Authentication - Invalid Credentials', async ({ 
    page,
    walletLoginPage 
  }) => {
    // 1. Navigate to /restore-wallet page
    await page.goto('https://events-dev.hamrolifebank.com/restore-wallet');
    await walletLoginPage.verifyPageLoaded();
    
    // 2. Enter invalid or incomplete mnemonic phrase (less than 12 words)
    await walletLoginPage.enterMnemonic('word1 word2 word3');
    await walletLoginPage.verifyInvalidMnemonic();
    
    // Clear and try with completely invalid mnemonic
    await walletLoginPage.clickReset();
    
    // 3. Enter completely invalid mnemonic phrase (random text)
    await walletLoginPage.enterMnemonic('invalid random text that is not a valid mnemonic phrase');
    
    // Verify system handles invalid credentials gracefully
    await walletLoginPage.verifyInvalidMnemonic();
    
    // Verify user remains on the same page
    await expect(page).toHaveURL(/.*restore-wallet/);
  });
});