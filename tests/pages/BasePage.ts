import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Common navigation elements
  get backButton(): Locator {
    return this.page.getByRole('button', { name: 'back' });
  }

  // Main navigation tabs
  get homeTab(): Locator {
    return this.page.getByRole('tab', { name: 'Home', exact: true });
  }

  get eventsTab(): Locator {
    return this.page.getByRole('tab', { name: 'Events', exact: true });
  }

  get organizationTab(): Locator {
    return this.page.getByRole('tab', { name: 'Organization', exact: true });
  }

  get donorsTab(): Locator {
    return this.page.getByRole('tab', { name: 'Donors', exact: true });
  }

  get organizerTab(): Locator {
    return this.page.getByRole('tab', { name: 'Organizer', exact: true });
  }

  // Common methods
  async navigateToHome(): Promise<void> {
    await this.homeTab.click();
  }

  async navigateToEvents(): Promise<void> {
    await this.eventsTab.click();
  }

  async navigateToDonors(): Promise<void> {
    await this.donorsTab.click();
  }

  async navigateToOrganizations(): Promise<void> {
    await this.organizationTab.click();
  }

  async navigateToOrganizers(): Promise<void> {
    await this.organizerTab.click();
  }

  async goBack(): Promise<void> {
    await this.backButton.click();
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }
}