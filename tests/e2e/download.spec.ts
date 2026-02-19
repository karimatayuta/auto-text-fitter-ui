import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  page.on('dialog', async (dialog) => {
    await dialog.accept();
  });
});

test('downloads preview as jpg and excludes metadata panel', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('[data-preview-capture="markdown-slide"]').locator('[data-testid="preview-metadata"]')).toHaveCount(0);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByTestId('download-jpg-button').click(),
  ]);

  expect(download.suggestedFilename()).toMatch(/^autoslide-text-fitter-.*\.jpg$/i);
});
