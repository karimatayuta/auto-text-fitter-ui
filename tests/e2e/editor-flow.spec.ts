import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const clipboardWrites: string[] = [];
    (window as unknown as { __clipboardWrites: string[] }).__clipboardWrites = clipboardWrites;
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: (value: string) => {
          clipboardWrites.push(value);
          return Promise.resolve();
        },
      },
      configurable: true,
    });
  });

  page.on('dialog', async (dialog) => {
    await dialog.accept();
  });
});

test('reflects edited markdown text in preview', async ({ page }) => {
  await page.goto('/');

  const updatedMarkdown = '# 更新済みタイトル\n\n本文を更新しました。';
  await page.getByTestId('editor-textarea').fill(updatedMarkdown);

  await expect(page.getByTestId('preview-markdown')).toContainText('更新済みタイトル');
  await expect(page.getByTestId('preview-markdown')).toContainText('本文を更新しました。');
});

test('updates layout and theme controls', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('width-range').fill('1200');
  await expect(page.getByTestId('width-number')).toHaveValue('1200');

  await page.getByTestId('aspect-lock').uncheck();
  await page.getByTestId('height-range').fill('620');
  await expect(page.getByTestId('height-number')).toHaveValue('620');

  await page.getByTestId('theme-select').selectOption('solarized-light');
  await expect(page.getByTestId('preview-theme-label')).toHaveText('Theme: solarized-light');
});

test('copies markdown text by using the copy button', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('copy-button').click();
  const clipboardWrites = await page.evaluate(() => (window as unknown as { __clipboardWrites: string[] }).__clipboardWrites);

  expect(clipboardWrites).toHaveLength(1);
  expect(clipboardWrites[0]).toContain('Markdown プレビューのテスト');
});
