import { type Locator, type Page } from '@playwright/test';

export const SORT_OPTIONS = {
  nameAsc: 'az',
  nameDesc: 'za',
  priceAsc: 'lohi',
  priceDesc: 'hilo',
} as const;

export type SortOption = (typeof SORT_OPTIONS)[keyof typeof SORT_OPTIONS];

export class InventoryPage {
  readonly container: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly title: Locator;

  constructor(private readonly page: Page) {
    this.container = page.getByTestId('inventory-container');
    this.productNames = page.getByTestId('inventory-item-name');
    this.productPrices = page.getByTestId('inventory-item-price');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.title = page.getByTestId('title');
  }

  async waitUntilLoaded(): Promise<void> {
    await this.container.waitFor();
    await this.title.filter({ hasText: 'Products' }).waitFor();
  }

  async productNameList(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  async productPriceList(): Promise<number[]> {
    const prices = await this.productPrices.allTextContents();
    return prices.map((price) => Number(price.replace('$', '').trim()));
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async cartCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) {
      return 0;
    }
    return Number((await this.cartBadge.textContent()) ?? '0');
  }

  async addProductToCartByName(productName: string): Promise<void> {
    const expected = (await this.cartCount()) + 1;
    const item = this.page.locator('.inventory_item').filter({
      has: this.page.getByTestId('inventory-item-name').getByText(productName, { exact: true }),
    });
    await item.getByRole('button', { name: 'Add to cart' }).click();
    await this.cartBadge.filter({ hasText: String(expected) }).waitFor();
  }

  async addFirstProductToCart(): Promise<void> {
    const expected = (await this.cartCount()) + 1;
    await this.page.getByRole('button', { name: 'Add to cart' }).first().click();
    await this.cartBadge.filter({ hasText: String(expected) }).waitFor();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
