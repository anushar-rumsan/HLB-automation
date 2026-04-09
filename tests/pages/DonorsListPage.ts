import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DonorsListPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Page elements
  get donorListHeader(): Locator {
    return this.page.getByText('Donor List');
  }

  get searchBox(): Locator {
    return this.page.getByRole('searchbox', { name: 'search text' });
  }

  get donorItems(): Locator {
    // target the outer clickable row only (has column-gap attribute), not the inner row
    return this.page.locator('ion-row[column-gap]');
  }

  get firstDonorItem(): Locator {
    return this.page.locator('ion-row[column-gap]').filter({ hasText: 'AYUSH KHANAL' });
  }

  get noResultsMessage(): Locator {
    return this.page.getByText('No results found');
  }

  // Actions
  async searchDonor(searchTerm: string): Promise<void> {
    await this.searchBox.fill(searchTerm);
  }

  async clearSearch(): Promise<void> {
    await this.searchBox.clear();
  }

  async clickFirstDonor(): Promise<void> {
    await this.firstDonorItem.click();
  }

  async clickDonorByName(name: string): Promise<void> {
    await this.page.locator('ion-row[column-gap]').filter({ hasText: name }).click();
  }

  // Verifications
  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*tabs\/donors$/);
    await expect(this.donorListHeader).toBeVisible();
  }

  async verifySearchFunctionality(): Promise<void> {
    await expect(this.searchBox).toBeVisible();
    await expect(this.searchBox).toBeEditable();
  }

  async verifyDonorsList(): Promise<void> {
    await expect(this.donorItems.first()).toBeVisible();
    
    // Verify first donor details are shown
    const firstDonor = this.firstDonorItem;
    await expect(firstDonor.getByText('AYUSH KHANAL', { exact: false })).toBeVisible();
    await expect(firstDonor.getByText('9844621877', { exact: false })).toBeVisible();
  }

  async verifySearchResults(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.noResultsMessage).toBeVisible();
    } else {
      await expect(this.donorItems).toHaveCount(expectedCount);
    }
  }

  async verifyDonorClickable(): Promise<void> {
    await expect(this.firstDonorItem).toBeVisible();
  }
}