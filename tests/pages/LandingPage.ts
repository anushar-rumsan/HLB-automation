import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LandingPage extends BasePage {
  private readonly url = 'https://events-dev.hamrolifebank.com/';

  constructor(page: Page) {
    super(page);
  }

  // Page elements
  get veinToVeinBranding(): Locator {
    return this.page.getByText('Vein-to-Vein');
  }

  get marketingMessage(): Locator {
    return this.page.getByText('Donation Journey');
  }

  get walletLoginButton(): Locator {
    return this.page.getByRole('button', { name: 'Wallet Login' });
  }

  // Actions
  async navigate(): Promise<void> {
    await this.page.goto(this.url);
    await this.waitForPageLoad();
  }

  async clickWalletLogin(): Promise<void> {
    await this.walletLoginButton.click();
  }

  // Verifications
  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle('HLB Event');
    await expect(this.veinToVeinBranding).toBeVisible();
    await expect(this.page.getByText('Your blood')).toBeVisible();
    await expect(this.page.getByText('Donation Journey')).toBeVisible();
    await expect(this.page.getByText('is Getting Smarter')).toBeVisible();
    await expect(this.walletLoginButton).toBeVisible();
  }

  async verifyResponsive(): Promise<void> {
    // Test different viewport sizes
    await this.page.setViewportSize({ width: 1920, height: 1080 });
    await expect(this.walletLoginButton).toBeVisible();
    
    await this.page.setViewportSize({ width: 768, height: 1024 });
    await expect(this.walletLoginButton).toBeVisible();
    
    await this.page.setViewportSize({ width: 375, height: 667 });
    await expect(this.walletLoginButton).toBeVisible();
  }
}