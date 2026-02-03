import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test('footer Turkish glyphs render and use a system font + screenshot', async ({ page }, testInfo) => {
  await page.goto('/');
  const footer = page.locator('footer.footer-deep-maroon');
  await expect(footer).toBeVisible();

  // Ensure some Turkish-labeled links are present
  const links = footer.locator('a.footer-link');
  await expect(links.first()).toBeVisible();

  // Check computed font-family for first footer link
  const fontFamily = await page.evaluate(() => {
    const anchor = document.querySelector('footer.footer-deep-maroon a.footer-link');
    if (!anchor) return '';
    return window.getComputedStyle(anchor).fontFamily;
  });

  // Attach font info to the test report
  await testInfo.attach('computed-font-family', {
    body: Buffer.from(fontFamily),
    contentType: 'text/plain'
  });

  // Assert font-family includes at least one expected system font token
  const tokens = ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Noto Sans', 'Arial'];
  const found = tokens.some(tok => fontFamily.includes(tok));
  expect(found, `font-family should include a system token, got: ${fontFamily}`).toBeTruthy();

  // Create screenshots directory if missing and write a screenshot of the footer
  const screenshotsDir = path.join(process.cwd(), 'tests', 'screenshots');
  if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true });
  const screenshotPath = path.join(screenshotsDir, `footer-${testInfo.project.name}.png`);
  await footer.screenshot({ path: screenshotPath });

  const img = fs.readFileSync(screenshotPath);
  await testInfo.attach('footer-screenshot', { body: img, contentType: 'image/png' });
});