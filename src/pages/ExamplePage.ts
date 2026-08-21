import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ExamplePage extends BasePage {
  readonly heading: Locator;
  readonly moreInfoLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h1');
    this.moreInfoLink = page.getByRole('link', { name: /more information/i });
  }
}
