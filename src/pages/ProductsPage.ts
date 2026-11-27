import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly shoppingCartLink: Locator;
  readonly pageUrlPattern = /inventory.html/;

  constructor(page: Page) {
    super(page);

    this.pageTitle = page.locator('.title');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('.inventory_item');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
  }

  getPageUrl(): string {
    return '/inventory.html';
  }

  async getProductCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  async sortProducts(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async openCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.inventoryItems.filter({
      hasText: productName
    });

    await product.locator('button').click();
  }
}