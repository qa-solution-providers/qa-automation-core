import type { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  constructor(protected page: Page) {}

  abstract getPageUrl(): string;

  async navigate(): Promise<void> {
    await this.page.goto(this.getPageUrl());
  }

  async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }

  async enterText(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async getText(locator: Locator): Promise<string> {
    return await locator.innerText();
  }
}