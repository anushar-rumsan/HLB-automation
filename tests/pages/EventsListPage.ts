import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class EventsListPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Page elements
  get eventListHeader(): Locator {
    return this.page.getByText('Event List');
  }

  get upcomingEventsTab(): Locator {
    return this.page.getByRole('tab', { name: 'Upcoming Events' });
  }

  get pastEventsTab(): Locator {
    return this.page.getByRole('tab', { name: 'Past Events' });
  }

  get eventItems(): Locator {
    // target the outer listitem rows only (not inner ion-rows)
    return this.page.locator('ion-item').filter({ hasText: 'Ragta dann garau' });
  }

  get firstEventItem(): Locator {
    return this.eventItems.first();
  }

  get floatingActionButton(): Locator {
    return this.page.locator('button').filter({ hasText: '+' }).or(
      this.page.locator('[class*="fab"]')
    );
  }

  // Actions
  async clickUpcomingEvents(): Promise<void> {
    await this.upcomingEventsTab.click({ force: true });
  }

  async clickPastEvents(): Promise<void> {
    await this.pastEventsTab.click({ force: true });
  }

  async clickFirstEvent(): Promise<void> {
    await this.firstEventItem.click();
  }

  async clickFloatingActionButton(): Promise<void> {
    await this.floatingActionButton.click();
  }

  // Verifications
  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*tabs\/events/);
    await expect(this.eventListHeader).toBeVisible();
  }

  async verifyEventTabs(): Promise<void> {
    await expect(this.upcomingEventsTab).toBeVisible();
    await expect(this.pastEventsTab).toBeVisible();
    await expect(this.upcomingEventsTab).toHaveAttribute('aria-selected', 'true');
  }

  async verifyEventsList(): Promise<void> {
    await expect(this.eventItems.first()).toBeVisible();
  }

  async verifyEventDetails(): Promise<void> {
    const eventItem = this.firstEventItem;
    await expect(eventItem.getByText('Ragta dann garau')).toBeVisible();
    await expect(eventItem.getByText('20 May, 2026')).toBeVisible();
    await expect(eventItem.getByText('50')).toBeVisible();
  }

  async verifyFloatingActionButton(): Promise<void> {
    await expect(this.floatingActionButton).toBeVisible();
  }
}