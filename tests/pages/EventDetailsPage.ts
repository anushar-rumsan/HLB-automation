import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class EventDetailsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Page elements
  get eventDetailHeader(): Locator {
    return this.page.getByText('Event Detail');
  }

  get eventName(): Locator {
    return this.page.getByText('Ragta dann garau');
  }

  get eventLocation(): Locator {
    return this.page.getByText('Sanepa');
  }

  get organizerName(): Locator {
    return this.page.getByText('Dristi dd');
  }

  get eventDate(): Locator {
    return this.page.getByText('from20thto20th May 2026');
  }

  get eventTime(): Locator {
    return this.page.getByText('10:00 AMto03:00 AM');
  }

  get contactNumber(): Locator {
    return this.page.getByText('9843820682');
  }

  get organization(): Locator {
    return this.page.getByText('Bharatpur Red Cross Society');
  }

  // Statistics
  get targetDonors(): Locator {
    return this.page.getByText('Target Donors').locator('..').getByText('50');
  }

  get totalPledgors(): Locator {
    return this.page.getByText('Total Pledgors').locator('..').getByText('0');
  }

  get totalDonors(): Locator {
    return this.page.getByText('Total Donors').locator('..').getByText('0');
  }

  // Action buttons
  get qrCodeButton(): Locator {
    return this.page.getByRole('button', { name: 'Qrcode' });
  }

  get editButton(): Locator {
    return this.page.getByRole('button', { name: 'Edit' });
  }

  // Analytics tabs
  get bloodGroupTab(): Locator {
    return this.page.getByRole('tab', { name: 'Blood Group' });
  }

  get ageGroupTab(): Locator {
    return this.page.getByRole('tab', { name: 'Age Group' });
  }

  get genderTab(): Locator {
    return this.page.getByRole('tab', { name: 'Gender' });
  }

  // Management tabs - scoped to ion-segment-button to avoid colliding with bottom nav tabs
  get donorsListTab(): Locator {
    return this.page.locator('ion-segment-button').filter({ hasText: 'Donors' }).getByRole('tab');
  }

  get volunteersTab(): Locator {
    return this.page.locator('ion-segment-button').filter({ hasText: 'Volunteers' }).getByRole('tab');
  }

  get pledgorsTab(): Locator {
    return this.page.locator('ion-segment-button').filter({ hasText: 'Pledgors' }).getByRole('tab');
  }

  // Search functionality
  get searchBox(): Locator {
    return this.page.getByRole('searchbox', { name: 'search text' });
  }

  // QR Code modal
  get qrCodeModal(): Locator {
    return this.page.locator('[role="dialog"]');
  }

  get qrCodeTitle(): Locator {
    return this.page.getByRole('heading', { name: 'Scan the QR to register for event' });
  }

  get qrCodeImage(): Locator {
    // QR code may render as img, svg, or canvas depending on the library
    return this.qrCodeModal.locator('img, svg, canvas').first();
  }

  get registrationUrl(): Locator {
    return this.page.getByText(/https:\/\/events-dev\.hamrolifebank\.com\/events\/.+\/public\/pledgor/);
  }

  get copyButton(): Locator {
    return this.page.getByRole('button', { name: 'Copy' });
  }

  get closeButton(): Locator {
    return this.page.getByRole('button', { name: 'Close' });
  }

  // Actions
  async clickQrCode(): Promise<void> {
    await this.qrCodeButton.click();
  }

  async clickEdit(): Promise<void> {
    await this.editButton.click();
  }

  async switchToBloodGroupAnalytics(): Promise<void> {
    // ion-segment-button intercepts pointer events; force is needed
    await this.bloodGroupTab.click({ force: true });
  }

  async switchToAgeGroupAnalytics(): Promise<void> {
    await this.ageGroupTab.click({ force: true });
  }

  async switchToGenderAnalytics(): Promise<void> {
    await this.genderTab.click({ force: true });
  }

  async switchToVolunteersTab(): Promise<void> {
    await this.volunteersTab.click({ force: true });
  }

  async switchToPledgorsTab(): Promise<void> {
    await this.pledgorsTab.click({ force: true });
  }

  async searchInCurrentTab(searchTerm: string): Promise<void> {
    await this.searchBox.fill(searchTerm);
  }

  async copyRegistrationUrl(): Promise<void> {
    await this.copyButton.click();
  }

  async closeQrCodeModal(): Promise<void> {
    await this.closeButton.click();
  }

  // Verifications
  async verifyPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*tabs\/events\/.+/);
    await expect(this.eventDetailHeader).toBeVisible();
  }

  async verifyEventInformation(): Promise<void> {
    await expect(this.eventName).toBeVisible();
    await expect(this.eventLocation).toBeVisible();
    await expect(this.organizerName).toBeVisible();
    await expect(this.eventDate).toBeVisible();
    await expect(this.eventTime).toBeVisible();
    await expect(this.contactNumber).toBeVisible();
    await expect(this.organization).toBeVisible();
  }

  async verifyEventStatistics(): Promise<void> {
    await expect(this.targetDonors).toBeVisible();
    await expect(this.totalPledgors).toBeVisible();
    await expect(this.totalDonors).toBeVisible();
  }

  async verifyActionButtons(): Promise<void> {
    await expect(this.qrCodeButton).toBeVisible();
    await expect(this.editButton).toBeVisible();
  }

  async verifyAnalyticsTabs(): Promise<void> {
    await expect(this.bloodGroupTab).toBeVisible();
    await expect(this.ageGroupTab).toBeVisible();
    await expect(this.genderTab).toBeVisible();
  }

  async verifyManagementTabs(): Promise<void> {
    await expect(this.donorsListTab).toBeVisible();
    await expect(this.volunteersTab).toBeVisible();
    await expect(this.pledgorsTab).toBeVisible();
    await expect(this.searchBox).toBeVisible();
  }

  async verifyQrCodeModal(): Promise<void> {
    await expect(this.qrCodeModal).toBeVisible();
    await expect(this.qrCodeTitle).toBeVisible();
    await expect(this.registrationUrl).toBeVisible();
    await expect(this.copyButton).toBeVisible();
    await expect(this.closeButton).toBeVisible();
  }

  async verifyQrCodeModalClosed(): Promise<void> {
    await expect(this.qrCodeModal).not.toBeVisible();
  }
}