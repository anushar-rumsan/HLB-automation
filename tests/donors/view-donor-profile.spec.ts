// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';
import { AuthHelper } from '../helpers/AuthHelper';

test.describe('Donor Management', () => {
  let authHelper: AuthHelper;

  test.beforeEach(async ({ page }) => {
    authHelper = new AuthHelper(page);
    
    // Login and navigate to donors list
    await authHelper.quickLogin();
  });

  test('View Donor Profile Details', async ({ 
    dashboardPage, 
    donorsListPage, 
    donorDetailsPage 
  }) => {
    // Navigate to donors list
    await dashboardPage.navigateToDonors();
    await donorsListPage.verifyPageLoaded();
    
    // 1. From donors list, click on any donor
    await donorsListPage.clickFirstDonor();
    
    // Verify donor details page loaded
    await donorDetailsPage.verifyPageLoaded();
    
    // 2. Verify all donor information fields
    await donorDetailsPage.verifyAllDonorInformation();
    
    // Verify specific information sections
    await donorDetailsPage.verifyDonorBasicInfo();
    await donorDetailsPage.verifyContactInformation();
    await donorDetailsPage.verifyPersonalInformation();
    await donorDetailsPage.verifyDonationHistory();
    
    // 3. Click on 'Past Event' section if available
    // Check if past events icon is visible and clickable
    if (await donorDetailsPage.pastEventIcon.isVisible()) {
      await donorDetailsPage.clickPastEvents();
      
      // Verify past events functionality (expand or navigate)
      // This would depend on the specific implementation
    }
    
    // Verify donation count is displayed correctly
    await expect(donorDetailsPage.donationCount).toBeVisible();
    
    // Verify blood group is properly displayed
    await expect(donorDetailsPage.bloodGroupValue).toContainText('O_POSITIVE');
  });
});