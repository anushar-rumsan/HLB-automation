import { test as base } from '@playwright/test';
import { LandingPage } from '../pages/LandingPage';
import { WalletLoginPage } from '../pages/WalletLoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { EventsListPage } from '../pages/EventsListPage';
import { EventDetailsPage } from '../pages/EventDetailsPage';
import { DonorsListPage } from '../pages/DonorsListPage';
import { DonorDetailsPage } from '../pages/DonorDetailsPage';

type PageFixtures = {
  landingPage: LandingPage;
  walletLoginPage: WalletLoginPage;
  dashboardPage: DashboardPage;
  eventsListPage: EventsListPage;
  eventDetailsPage: EventDetailsPage;
  donorsListPage: DonorsListPage;
  donorDetailsPage: DonorDetailsPage;
};

export const test = base.extend<PageFixtures>({
  landingPage: async ({ page }, use) => {
    const landingPage = new LandingPage(page);
    await use(landingPage);
  },

  walletLoginPage: async ({ page }, use) => {
    const walletLoginPage = new WalletLoginPage(page);
    await use(walletLoginPage);
  },

  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  eventsListPage: async ({ page }, use) => {
    const eventsListPage = new EventsListPage(page);
    await use(eventsListPage);
  },

  eventDetailsPage: async ({ page }, use) => {
    const eventDetailsPage = new EventDetailsPage(page);
    await use(eventDetailsPage);
  },

  donorsListPage: async ({ page }, use) => {
    const donorsListPage = new DonorsListPage(page);
    await use(donorsListPage);
  },

  donorDetailsPage: async ({ page }, use) => {
    const donorDetailsPage = new DonorDetailsPage(page);
    await use(donorDetailsPage);
  },
});

export { expect } from '@playwright/test';