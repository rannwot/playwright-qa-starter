import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async waitUntilLoaded(): Promise<void> {
    await this.title.filter({ hasText: 'Your Cart' }).waitFor();
  }

  async itemCount(): Promise<number> {
    await this.waitUntilLoaded();
    return this.items.count();
  }

  async itemNameList(): Promise<string[]> {
    await this.waitUntilLoaded();
    return this.itemNames.allTextContents();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
