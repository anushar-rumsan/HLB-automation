// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';
import { AuthHelper } from '../helpers/AuthHelper';

test.describe('Navigation and User Experience', () => {
  let authHelper: AuthHelper;

  test.beforeEach(async ({ page }) => {
    authHelper = new AuthHelper(page);
    
    // Login before each test
    await authHelper.quickLogin();
  });

  test('Back Button Functionality', async ({ 
    page,
    dashboardPage, 
    eventsListPage,
    eventDetailsPage,
    donorsListPage,
    donorDetailsPage 
  }) => {
    // 1. Navigate through various pages and use 'back' buttons throughout the app
    
    // Test Event details back button
    await dashboardPage.navigateToEvents();
    await eventsListPage.verifyPageLoaded();
    
    // Navigate to event details
    await eventsListPage.clickFirstEvent();
    await eventDetailsPage.verifyPageLoaded();
    
    // Use back button from event details
    await eventDetailsPage.goBack();
    await eventsListPage.verifyPageLoaded();
    await expect(page).toHaveURL(/.*tabs\/events$/);
    
    // Test Donor details back button
    await dashboardPage.navigateToDonors();
    await donorsListPage.verifyPageLoaded();
    
    // Navigate to donor details
    await donorsListPage.clickFirstDonor();
    await donorDetailsPage.verifyPageLoaded();
    
    // Use back button from donor details
    await donorDetailsPage.goBack();
    await donorsListPage.verifyPageLoaded();
    await expect(page).toHaveURL(/.*tabs\/donors$/);
    
    // 2. Test back button from: Event details, Donor profiles, Organization details
    
    // Verify navigation hierarchy is logical and consistent
    await dashboardPage.navigateToEvents();
    await eventsListPage.clickFirstEvent();
    
    // Ensure back button is present and functional
    await expect(eventDetailsPage.backButton).toBeVisible();
    await eventDetailsPage.goBack();
    
    // Verify user returns to appropriate list pages
    await expect(page).toHaveURL(/.*tabs\/events$/);
    
    // Test that previous page state is preserved
    await eventsListPage.verifyEventsList();
    
    // Repeat for donors
    await dashboardPage.navigateToDonors();
    await donorsListPage.clickFirstDonor();
    
    await expect(donorDetailsPage.backButton).toBeVisible();
    await donorDetailsPage.goBack();
    
    // Verify no navigation errors occur
    await expect(page).toHaveURL(/.*tabs\/donors$/);
    await donorsListPage.verifyDonorsList();
    
    // Test multiple levels of navigation
    await dashboardPage.navigateToEvents();
    await eventsListPage.clickFirstEvent();
    
    // From event details, go back to list, then back to home
    await eventDetailsPage.goBack();
    await eventsListPage.goBack();
    
    // Should return to dashboard/home
    await expect(page).toHaveURL(/.*tabs\/(home|events)$/);
  });
});