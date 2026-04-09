// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';

test.describe('Authentication and Access', () => {
  test('Wallet Authentication - Successful Login', async ({ 
    landingPage, 
    walletLoginPage, 
    dashboardPage 
  }) => {
    // 1. Click on 'Wallet Login' button from landing page
    await landingPage.navigate();
    await landingPage.clickWalletLogin();
    
    // Verify wallet login page loaded correctly
    await walletLoginPage.verifyPageLoaded();
    await walletLoginPage.verifyInitialState();
    
    // 2. Enter valid 12-word mnemonic phrase in the text box
    const validMnemonic = 'faith weasel any lake collect dash devote brand front solar top mouse';
    await walletLoginPage.enterMnemonic(validMnemonic);
    
    // Verify form state after entering mnemonic
    await walletLoginPage.verifyMnemonicEntered();
    
    // 3. Click Submit button
    await walletLoginPage.clickSubmit();
    
    // Verify successful navigation to dashboard
    await dashboardPage.verifyPageLoaded();
    await dashboardPage.verifyUserProfile();
    await dashboardPage.verifyMainNavigation();
  });
});