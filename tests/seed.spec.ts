import { test } from '@playwright/test';
import { AuthHelper } from './helpers/AuthHelper';

test.describe('Test group', () => {
  // One-time helper test to generate an authenticated storage state
  // and persist it to test_data/auth.json for reuse in other tests.
  test('seed', async ({ page }) => {
    const authHelper = new AuthHelper(page);

    // Perform a full login using the valid mnemonic
    await authHelper.quickLogin();

    // Save the authenticated state (cookies, localStorage, etc.)
    await page.context().storageState({ path: 'test_data/auth.json' });
  });
});
