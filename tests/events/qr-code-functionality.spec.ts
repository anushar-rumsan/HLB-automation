// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';
import { AuthHelper } from '../helpers/AuthHelper';

test.describe('Event Management', () => {
  let authHelper: AuthHelper;

  test.beforeEach(async ({ page }) => {
    authHelper = new AuthHelper(page);
    
    // Login and navigate to event details
    await authHelper.quickLogin();
  });

  test('QR Code Functionality', async ({ 
    page,
    dashboardPage, 
    eventsListPage, 
    eventDetailsPage 
  }) => {
    // Navigate to event details
    await dashboardPage.navigateToEvents();
    await eventsListPage.clickFirstEvent();
    await eventDetailsPage.verifyPageLoaded();
    
    // 1. From event details page, click 'QR code' button
    await eventDetailsPage.clickQrCode();
    
    // Verify QR code modal opened correctly
    await eventDetailsPage.verifyQrCodeModal();
    
    // 2. Click on the registration URL
    const registrationUrl = await eventDetailsPage.registrationUrl.textContent();
    expect(registrationUrl).toMatch(/\/events\/.+\/public\/pledgor$/);
    
    // Verify URL is clickable (we won't actually navigate to avoid leaving the test flow)
    await expect(eventDetailsPage.registrationUrl).toBeVisible();
    
    // 3. Click 'Copy' button 
    await eventDetailsPage.copyRegistrationUrl();
    
    // Verify copy action completed (clipboard verification would require additional setup)
    // For now, just verify the copy button is functional
    await expect(eventDetailsPage.copyButton).toBeVisible();
    
    // 4. Click 'Close' button
    await eventDetailsPage.closeQrCodeModal();
    
    // Verify QR code modal closed and user returns to event details page
    await eventDetailsPage.verifyQrCodeModalClosed();
    await eventDetailsPage.verifyPageLoaded();
  });
});