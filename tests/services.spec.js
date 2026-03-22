// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Services Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/services.html');
  });

  test('has correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Services.*MindSmartAI/);
  });

  test('hero renders with heading', async ({ page }) => {
    const hero = page.locator('.srv-hero');
    await expect(hero).toBeVisible();
    await expect(hero.locator('.srv-hero-title')).toContainText('Six Services');
    const video = hero.locator('video');
    await expect(video).toBeAttached();
    await expect(video).toHaveAttribute('autoplay');
  });

  test('hero badges render', async ({ page }) => {
    await expect(page.locator('.srv-badge')).toHaveCount(5);
  });

  // ── All 6 service sections ────────────────────────────────
  // Titles use <br> tags so browser text content collapses the break —
  // match on the first word only to avoid whitespace ambiguity.
  const services = [
    { id: '#ai',        label: 'Service 01', title: 'AI',       stat: '60%'  },
    { id: '#web',       label: 'Service 02', title: 'Web',      stat: '98'   },
    { id: '#marketing', label: 'Service 03', title: 'Digital',  stat: '4.2×' },
    { id: '#social',    label: 'Service 04', title: 'Social',   stat: '280%' },
    { id: '#seo',       label: 'Service 05', title: 'SEO',      stat: '#1'   },
    { id: '#branding',  label: 'Service 06', title: 'Branding', stat: '100%' },
  ];

  for (const svc of services) {
    test(`${svc.label} section renders correctly`, async ({ page }) => {
      const section = page.locator(`${svc.id}`);
      await expect(section).toBeVisible();
      await expect(section.locator('.sd-number')).toContainText(svc.label);
      await expect(section.locator('.sd-title')).toContainText(svc.title);
      await expect(section.locator('.sd-desc')).not.toBeEmpty();

      // 8 feature bullets
      await expect(section.locator('.sd-feat')).toHaveCount(8);

      // 2 action buttons
      await expect(section.locator('.sd-actions .btn')).toHaveCount(2);

      // floating stat badge
      await expect(section.locator('.sdf-num')).toContainText(svc.stat);

      // video element
      const video = section.locator('video');
      await expect(video).toBeAttached();
      await expect(video).toHaveAttribute('autoplay');
      await expect(video).toHaveAttribute('muted');
      await expect(video).toHaveAttribute('loop');
    });
  }

  // ── Mini CTA ─────────────────────────────────────────────
  test('mini CTA section renders with button', async ({ page }) => {
    const cta = page.locator('.services-mini-cta');
    await expect(cta).toBeVisible();
    await expect(cta.locator('.btn-primary')).toContainText('Book Free Call');
  });

  // ── Footer ───────────────────────────────────────────────
  test('footer has privacy and terms links', async ({ page }) => {
    await expect(page.locator('footer a[href="privacy.html"]')).toBeVisible();
    await expect(page.locator('footer a[href="terms.html"]')).toBeVisible();
  });

  // ── Navbar ───────────────────────────────────────────────
  test('Services link is active in navbar', async ({ page }) => {
    await expect(page.locator('.nav-links a[href="services.html"]')).toHaveClass(/active/);
  });

  // ── Navigation ───────────────────────────────────────────
  test('CTA button in AI section navigates to contact', async ({ page }) => {
    await page.locator('#ai .btn-primary').click();
    await expect(page).toHaveURL(/contact/);
  });

});
