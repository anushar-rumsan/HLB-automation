import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DonorDetailsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Page elements
  get donorDetailHeader(): Locator {
    return this.page.getByText('Donor Detail');
  }

  get donorName(): Locator {
    return this.page.getByText('1AYUSH KHANAL');
  }

  get profileImage(): Locator {
    return this.page.locator('img').first();
  }

  // Information sections
  get addressSection(): Locator {
    return this.page.getByRole('heading', { name: 'Address', level: 2 });
  }

  get contactSection(): Locator {
    return this.page.getByRole('heading', { name: 'Contact', level: 2 });
  }

  get contactNumber(): Locator {
    return this.page.getByRole('heading', { name: '9844621877', level: 3 });
  }

  get emailSection(): Locator {
    return this.page.getByRole('heading', { name: 'Email', level: 2 });
  }

  get genderSection(): Locator {
    return this.page.getByRole('heading', { name: 'Gender', level: 2 });
  }

  get genderValue(): Locator {
    return this.page.getByRole('heading', { name: 'MALE', level: 3 });
  }

  get bloodGroupSection(): Locator {
    return this.page.getByRole('heading', { name: 'BloodGroup', level: 2 });
  }

  get bloodGroupValue(): Locator {
    return this.page.getByRole('heading', { name: 'O_POSITIVE', level: 3 });
  }

  get pastEventSection(): Locator {
    return this.page.getByRole('heading', { name: 'Past Event', level: 2 });
  }

  get pastEventIcon(): Locator {
    return this.pastEventSection.locator('img');
  }

  get lastDonatedSection(): Locator {
    return this.page.getByRole('heading', { name: 'Last Donated', level: 2 });
  }

  get nationalDonorStatus(): Locator {
    return this.page.getByRole('heading', { name: 'IsNationalWideDonor', level: 3 });
  }

  get donationCountSection(): Locator {
    return this.page.getByRole('heading', { name: 'Total count of Donation', level: 3 });
  }

  get donationCount(): Locator {
    return this.page.getByText('0').last();
  }

  // Actions
  async clickPastEvents(): Promise<void> {
    await this.pastEventIcon.click();
  }

  // Verifications
  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*tabs\/donors\/.+/);
    await expect(this.donorDetailHeader).toBeVisible();
  }

  async verifyDonorBasicInfo(): Promise<void> {
    await expect(this.donorName).toBeVisible();
    await expect(this.profileImage).toBeVisible();
  }

  async verifyContactInformation(): Promise<void> {
    await expect(this.addressSection).toBeVisible();
    await expect(this.contactSection).toBeVisible();
    await expect(this.contactNumber).toBeVisible();
    await expect(this.emailSection).toBeVisible();
  }

  async verifyPersonalInformation(): Promise<void> {
    await expect(this.genderSection).toBeVisible();
    await expect(this.genderValue).toBeVisible();
    await expect(this.bloodGroupSection).toBeVisible();
    await expect(this.bloodGroupValue).toBeVisible();
  }

  async verifyDonationHistory(): Promise<void> {
    await expect(this.pastEventSection).toBeVisible();
    await expect(this.lastDonatedSection).toBeVisible();
    await expect(this.nationalDonorStatus).toBeVisible();
    await expect(this.donationCountSection).toBeVisible();
    await expect(this.donationCount).toBeVisible();
  }

  async verifyAllDonorInformation(): Promise<void> {
    await this.verifyDonorBasicInfo();
    await this.verifyContactInformation();
    await this.verifyPersonalInformation();
    await this.verifyDonationHistory();
  }
}