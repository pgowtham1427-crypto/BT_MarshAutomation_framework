import { test, expect } from '@fixtures/pageFixtures';

test.describe('Example UI test', () => {
  test('homepage shows expected heading', async ({ examplePage }) => {
    await examplePage.goto('/');
    await expect(examplePage.heading).toHaveText('Example Domain');
    await expect(examplePage.moreInfoLink).toBeVisible();
  });
});
