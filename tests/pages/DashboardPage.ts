import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Page elements
  get userNameHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Santosh Shrestha', level: 1 });
  }

  get organizationHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Hamro Lifebank', level: 3 });
  }

  get phoneNumber(): Locator {
    return this.page.getByText('9845088542');
  }

  get userProfile(): Locator {
    return this.page.locator('[class*="profile"]').first();
  }

  // Actions
  async verifyUserProfile(): Promise<void> {
    await expect(this.userNameHeading).toBeVisible();
    await expect(this.organizationHeading).toBeVisible();
    await expect(this.phoneNumber).toBeVisible();
  }

  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*tabs\/home/);
    await expect(this.homeTab).toHaveAttribute('aria-selected', 'true');
  }

  async verifyMainNavigation(): Promise<void> {
    await expect(this.homeTab).toBeVisible();
    await expect(this.eventsTab).toBeVisible();
    await expect(this.organizationTab).toBeVisible();
    await expect(this.donorsTab).toBeVisible();
    await expect(this.organizerTab).toBeVisible();
  }
}