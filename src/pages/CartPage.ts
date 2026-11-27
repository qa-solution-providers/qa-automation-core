import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly checkoutButton: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    super(page);

    this.checkoutButton = page.locator('#checkout');
    this.cartItems = page.locator('.cart_item');
  }

  getPageUrl(): string {
    return '/cart.html';
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}