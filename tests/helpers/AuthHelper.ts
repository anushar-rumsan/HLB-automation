import { Page } from '@playwright/test';
import { LandingPage } from '../pages/LandingPage';
import { WalletLoginPage } from '../pages/WalletLoginPage';
import { DashboardPage } from '../pages/DashboardPage';

export class AuthHelper {
  private page: Page;
  private landingPage: LandingPage;
  private walletLoginPage: WalletLoginPage;
  private dashboardPage: DashboardPage;

  constructor(page: Page) {
    this.page = page;
    this.landingPage = new LandingPage(page);
    this.walletLoginPage = new WalletLoginPage(page);
    this.dashboardPage = new DashboardPage(page);
  }

  /**
   * Complete login flow from landing page to dashboard
   */
  async login(): Promise<void> {
    // Navigate to landing page
    await this.landingPage.navigate();
    
    // Click wallet login
    await this.landingPage.clickWalletLogin();
    
    // Verify wallet login page loaded
    await this.walletLoginPage.verifyPageLoaded();
    
    // Perform login with valid mnemonic
    await this.walletLoginPage.loginWithValidMnemonic();
    
    // Verify successful login
    await this.dashboardPage.verifyPageLoaded();
  }

  /**
   * Quick login for tests that require authenticated state
   */
  async quickLogin(): Promise<void> {
    await this.page.goto('https://events-dev.hamrolifebank.com/');
    await this.page.getByRole('button', { name: 'Wallet Login' }).click();
    const validMnemonic = 'faith weasel any lake collect dash devote brand front solar top mouse';
    await this.page.locator('input[placeholder="Please enter 12 words pneumonics"]').fill(validMnemonic);
    await this.page.getByRole('button', { name: 'Submit' }).click();
    
    
    // Wait for dashboard to load
    await this.page.waitForURL('**/tabs/home');
  }

  /**
   * Logout (navigate back to landing page)
   */
  async logout(): Promise<void> {
    await this.page.goto('https://events-dev.hamrolifebank.com/');
  }
}