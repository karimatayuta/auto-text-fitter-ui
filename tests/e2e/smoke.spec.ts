import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  page.on('dialog', async (dialog) => {
    await dialog.accept();
  });
});

test('renders the initial editor and markdown preview', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'AutoSlide Text Fitter' })).toBeVisible();
  await expect(page.getByTestId('editor-textarea')).toContainText('Markdown プレビューのテスト');
  await expect(page.getByTestId('preview-markdown')).toContainText('Markdown プレビューのテスト');
  await expect(page.getByTestId('optimize-button')).toHaveCount(0);
});
