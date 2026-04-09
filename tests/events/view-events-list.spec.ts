// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';
import { AuthHelper } from '../helpers/AuthHelper';

test.describe('Event Management', () => {
  let authHelper: AuthHelper;

  test.beforeEach(async ({ page }) => {
    authHelper = new AuthHelper(page);
    
    // Login before each test
    await authHelper.quickLogin();
  });

  test('View Events List', async ({ dashboardPage, eventsListPage }) => {
    // 1. After successful login, click on 'Events' tab
    await dashboardPage.navigateToEvents();
    
    // Verify events page loaded correctly
    await eventsListPage.verifyPageLoaded();
    await eventsListPage.verifyEventTabs();
    await eventsListPage.verifyEventsList();
    await eventsListPage.verifyEventDetails();
    
    // 2. Click on 'Past Events' tab
    await eventsListPage.clickPastEvents();
    
    // Verify tab switch (may show empty list)
    await expect(eventsListPage.pastEventsTab).toHaveAttribute('aria-selected', 'true');
    
    // Switch back to upcoming events
    await eventsListPage.clickUpcomingEvents();
    await expect(eventsListPage.upcomingEventsTab).toHaveAttribute('aria-selected', 'true');
    
    // 3. Verify floating action button for creating new events
    await eventsListPage.verifyFloatingActionButton();
  });
});