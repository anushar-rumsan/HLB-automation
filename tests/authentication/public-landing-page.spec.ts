// spec: specs/hlb-events-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/pageFixtures';

test.describe('Authentication and Access', () => {
  test('Public Landing Page Access', async ({ landingPage }) => {
    // 1. Navigate to https://events-dev.hamrolifebank.com/
    await landingPage.navigate();
    
    // Verify page loads successfully and displays expected content
    await landingPage.verifyPageLoaded();
    
    // 2. Verify page responsiveness by resizing browser window
    await landingPage.verifyResponsive();
  });
});