import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class WalletLoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Page elements
  get walletLoginHeader(): Locator {
    return this.page.getByText('Wallet Login');
  }

  get mnemonicInput(): Locator {
    return this.page.locator('input[placeholder="Please enter 12 words pneumonics"]');
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  get cancelButton(): Locator {
    return this.page.getByRole('button', { name: 'Cancel' });
  }

  get resetButton(): Locator {
    return this.page.getByRole('button', { name: 'reset' });
  }

  // Actions
  async enterMnemonic(mnemonic: string): Promise<void> {
    await this.mnemonicInput.fill(mnemonic);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async clickReset(): Promise<void> {
    await this.resetButton.click();
  }

  async loginWithValidMnemonic(): Promise<void> {
    const validMnemonic = "faith weasel any lake collect dash devote brand front solar top mouse";
    await this.enterMnemonic(validMnemonic);
    await this.clickSubmit();
  }

  // Verifications
  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*restore-wallet/);
    await expect(this.walletLoginHeader).toBeVisible();
    await expect(this.mnemonicInput).toBeVisible();
    await expect(this.cancelButton).toBeVisible();
  }

  async verifyInitialState(): Promise<void> {
    await expect(this.submitButton).toBeDisabled();
    await expect(this.mnemonicInput).toHaveValue('');
  }

  async verifyMnemonicEntered(): Promise<void> {
    await expect(this.submitButton).toBeEnabled();
    await expect(this.resetButton).toBeVisible();
  }

  async verifyInvalidMnemonic(): Promise<void> {
    await expect(this.submitButton).toBeDisabled();
  }
}