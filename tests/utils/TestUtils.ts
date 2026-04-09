import { Page, Locator, expect } from '@playwright/test';

export class TestUtils {
  
  /**
   * Wait for element to be visible with custom timeout
   */
  static async waitForVisible(locator: Locator, timeout: number = 10000): Promise<void> {
    await expect(locator).toBeVisible({ timeout });
  }
  
  /**
   * Wait for element to contain specific text
   */
  static async waitForText(locator: Locator, text: string, timeout: number = 10000): Promise<void> {
    await expect(locator).toContainText(text, { timeout });
  }
  
  /**
   * Wait for page to reach specific URL pattern
   */
  static async waitForUrl(page: Page, urlPattern: string | RegExp, timeout: number = 10000): Promise<void> {
    await expect(page).toHaveURL(urlPattern, { timeout });
  }
  
  /**
   * Safe click - waits for element to be visible and clickable
   */
  static async safeClick(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
    await expect(locator).toBeEnabled();
    await locator.click();
  }
  
  /**
   * Safe fill - waits for input to be visible and editable
   */
  static async safeFill(locator: Locator, text: string): Promise<void> {
    await expect(locator).toBeVisible();
    await expect(locator).toBeEditable();
    await locator.fill(text);
  }
  
  /**
   * Verify multiple elements are visible
   */
  static async verifyElementsVisible(locators: Locator[]): Promise<void> {
    for (const locator of locators) {
      await expect(locator).toBeVisible();
    }
  }
  
  /**
   * Wait for loading to complete (network idle)
   */
  static async waitForLoad(page: Page): Promise<void> {
    await page.waitForLoadState('networkidle');
  }
  
  /**
   * Scroll element into view if needed
   */
  static async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }
  
  /**
   * Get element text content safely
   */
  static async getTextContent(locator: Locator): Promise<string> {
    await expect(locator).toBeVisible();
    const text = await locator.textContent();
    return text || '';
  }
  
  /**
   * Take full page screenshot with custom name
   */
  static async takeScreenshot(page: Page, name: string): Promise<Buffer> {
    return await page.screenshot({ 
      path: `test-results/screenshots/${name}.png`,
      fullPage: true 
    });
  }
  
  /**
   * Verify page title and URL together
   */
  static async verifyPageIdentity(page: Page, title: string, urlPattern: string | RegExp): Promise<void> {
    await expect(page).toHaveTitle(title);
    await expect(page).toHaveURL(urlPattern);
  }
  
  /**
   * Check if element exists without throwing error
   */
  static async elementExists(locator: Locator): Promise<boolean> {
    try {
      await expect(locator).toBeVisible({ timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  }
  
  /**
   * Wait for element to disappear
   */
  static async waitForHidden(locator: Locator, timeout: number = 10000): Promise<void> {
    await expect(locator).toBeHidden({ timeout });
  }
  
  /**
   * Verify responsive behavior by testing different viewport sizes
   */
  static async testResponsive(page: Page, element: Locator): Promise<void> {
    const viewports = [
      { width: 1920, height: 1080 }, // Desktop
      { width: 768, height: 1024 },  // Tablet
      { width: 375, height: 667 }    // Mobile
    ];
    
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await expect(element).toBeVisible();
    }
  }
  
  /**
   * Generate random test data
   */
  static generateTestData() {
    const timestamp = Date.now();
    return {
      email: `test${timestamp}@example.com`,
      phone: `98${timestamp.toString().slice(-8)}`,
      name: `TestUser${timestamp}`,
      text: `Test content ${timestamp}`
    };
  }
  
  /**
   * Retry action with specified attempts
   */
  static async retry<T>(
    action: () => Promise<T>, 
    maxAttempts: number = 3, 
    delay: number = 1000
  ): Promise<T> {
    let lastError: Error;
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await action();
      } catch (error) {
        lastError = error as Error;
        if (attempt < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    
    throw lastError!;
  }
  
  /**
   * Compare two arrays of text content from elements
   */
  static async compareElementLists(locators1: Locator[], locators2: Locator[]): Promise<boolean> {
    if (locators1.length !== locators2.length) return false;
    
    for (let i = 0; i < locators1.length; i++) {
      const text1 = await this.getTextContent(locators1[i]);
      const text2 = await this.getTextContent(locators2[i]);
      if (text1 !== text2) return false;
    }
    
    return true;
  }
}