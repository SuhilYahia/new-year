import { expect, test } from '@playwright/test';

test.describe('For You, Mom — 2027 full seven-scene journey', () => {
  test('walks through all seven scenes cleanly with RTL and zero overflow', async ({ page }, testInfo) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const tag = testInfo.project.name;

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/');

    // Confirm RTL & Arabic metadata
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

    // Scene 01 — Awakening
    await expect(page.getByText('هناك هدايا لا تُشترى، ومشاعر لا تختصرها الكلمات...')).toBeVisible();
    await page.waitForTimeout(900);
    await page.screenshot({ path: `test-results/shots/${tag}-01-awakening.png` });
    const noOverflow01 = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 1,
    );
    expect(noOverflow01).toBe(true);
    await page.getByRole('button', { name: 'ابدئي الرحلة يا أمي' }).click();

    // Scene 02 — Name Reveal
    await expect(page.getByText('سعاد محمد حسن')).toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(800);
    await page.screenshot({ path: `test-results/shots/${tag}-02-name.png` });
    await page.getByRole('button', { name: 'ادخلي حديقة الحب' }).click();

    // Scene 03 — Rose Garden
    await expect(page.getByText('حديقة الحب')).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /وردة 1|أنتِ الأمان/ }).click();
    await expect(page.getByText('أنتِ الأمان').first()).toBeVisible();
    await page.waitForTimeout(700);
    await page.screenshot({ path: `test-results/shots/${tag}-03-garden.png` });
    await page.getByRole('button', { name: 'إلى باقتكِ الخاصة' }).click();

    // Scene 04 — Bouquet
    await expect(page.getByText('باقة تفوق الكلمات')).toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(900);
    await page.screenshot({ path: `test-results/shots/${tag}-04-bouquet.png` });
    await page.getByRole('button', { name: 'هذه الورود لكِ يا أمي' }).click();

    // Scene 05 — Envelope
    await expect(page.getByText('رسالة من قلبي إليكِ')).toBeVisible({ timeout: 12000 });
    await page.waitForTimeout(600);
    await page.screenshot({ path: `test-results/shots/${tag}-05-envelope.png` });
    await page.getByRole('button', { name: 'افتحي الرسالة' }).first().click();

    // Scene 06 — Personal Letter (auto-advances after envelope unfolds)
    await expect(page.getByText('إلى أمي الغالية، سعاد محمد حسن')).toBeVisible({ timeout: 14000 });
    const showAll = page.getByRole('button', { name: 'إظهار الرسالة كاملة' });
    if (await showAll.isVisible()) {
      await showAll.click();
    }
    await expect(page.getByText('ابنكِ سهيل ❤️')).toBeVisible();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `test-results/shots/${tag}-06-letter.png` });

    const noOverflowLetter = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 1,
    );
    expect(noOverflowLetter).toBe(true);

    // Advance to Scene 07 — Finale
    await page.getByRole('button', { name: 'إلى الختام والأمنية' }).click();
    await expect(page.getByText('كل عام وأنتِ بخير يا أمي')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('كل عام وأنتِ أجمل أعوامي')).toBeVisible();
    await expect(page.getByRole('button', { name: 'احتفظي بالذكرى' })).toBeVisible();
    await page.waitForTimeout(900);
    await page.screenshot({ path: `test-results/shots/${tag}-07-finale.png` });

    // Replay returns cleanly to Scene 01
    await page.getByRole('button', { name: 'عيشي اللحظة من جديد' }).click();
    await expect(page.getByRole('button', { name: 'ابدئي الرحلة يا أمي' })).toBeVisible({
      timeout: 8000,
    });

    // Verify Light Mode toggle updates document theme and renders cleanly
    const lightToggle = page.getByRole('button', { name: 'الوضع الفاتح' });
    if (await lightToggle.isVisible()) {
      await lightToggle.click();
    }
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.waitForTimeout(700);
    await page.screenshot({ path: `test-results/shots/${tag}-01-light-mode.png` });

    // Switch back to Dark Mode cleanly for clean default state
    await page.getByRole('button', { name: 'الوضع الداكن' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    expect(pageErrors).toEqual([]);
    const realErrors = consoleErrors.filter((e) => !e.includes('THREE.WebGLRenderer'));
    expect(realErrors).toEqual([]);
  });
});
