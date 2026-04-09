// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';
import { AuthHelper } from '../helpers/AuthHelper';

test.describe('Event Management', () => {
  let authHelper: AuthHelper;

  test.beforeEach(async ({ page }) => {
    authHelper = new AuthHelper(page);
    
    // Login and navigate to events list
    await authHelper.quickLogin();
  });

  test('View Event Details', async ({ 
    dashboardPage, 
    eventsListPage, 
    eventDetailsPage 
  }) => {
    // Navigate to events list
    await dashboardPage.navigateToEvents();
    await eventsListPage.verifyPageLoaded();
    
    // 1. From events list, click on any event item
    await eventsListPage.clickFirstEvent();
    
    // Verify event details page loaded
    await eventDetailsPage.verifyPageLoaded();
    await eventDetailsPage.verifyEventInformation();
    await eventDetailsPage.verifyEventStatistics();
    await eventDetailsPage.verifyActionButtons();
    
    // 2. Verify analytics tabs are present
    await eventDetailsPage.verifyAnalyticsTabs();
    
    // Test switching between analytics tabs
    await eventDetailsPage.switchToBloodGroupAnalytics();
    await expect(eventDetailsPage.bloodGroupTab).toHaveAttribute('aria-selected', 'true');
    
    await eventDetailsPage.switchToAgeGroupAnalytics();
    await expect(eventDetailsPage.ageGroupTab).toHaveAttribute('aria-selected', 'true');
    
    await eventDetailsPage.switchToGenderAnalytics();
    await expect(eventDetailsPage.genderTab).toHaveAttribute('aria-selected', 'true');
    
    // 3. Verify management tabs are present
    await eventDetailsPage.verifyManagementTabs();
    
    // Test switching between management tabs
    await eventDetailsPage.switchToVolunteersTab();
    await expect(eventDetailsPage.volunteersTab).toHaveAttribute('aria-selected', 'true');
    
    await eventDetailsPage.switchToPledgorsTab();
    await expect(eventDetailsPage.pledgorsTab).toHaveAttribute('aria-selected', 'true');
  });
});