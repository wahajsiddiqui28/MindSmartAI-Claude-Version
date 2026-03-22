// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Home Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // ── Page Loader ──────────────────────────────────────────
  test('page loader appears and dismisses', async ({ page }) => {
    // Loader should be visible immediately on fresh load
    const loader = page.locator('#page-loader');
    // Wait for it to become hidden (dismisses within 3s)
    await expect(loader).toHaveClass(/hidden/, { timeout: 4000 });
  });

  // ── Metadata ─────────────────────────────────────────────
  test('has correct title and meta description', async ({ page }) => {
    await expect(page).toHaveTitle(/MindSmartAI/);
    const desc = page.locator('meta[name="description"]');
    await expect(desc).toHaveAttribute('content', /AI/i);
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute('content', /MindSmartAI/);
  });

  // ── Skip link (accessibility) ─────────────────────────────
  test('skip-to-content link exists', async ({ page }) => {
    const skip = page.locator('.skip-link');
    await expect(skip).toHaveAttribute('href', '#main');
  });

  // ── Navbar ───────────────────────────────────────────────
  test('navbar renders with all links', async ({ page }) => {
    const nav = page.locator('.navbar');
    await expect(nav).toBeVisible();
    await expect(nav.locator('.nav-logo')).toContainText('MindSmartAI');
    await expect(page.locator('.nav-links a')).toHaveCount(5);
    await expect(page.locator('.nav-links a[href="services.html"]')).toBeVisible();
    await expect(page.locator('.nav-links a[href="contact.html"]')).toBeVisible();
  });

  test('navbar becomes scrolled after scrolling down', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 200));
    await expect(page.locator('.navbar')).toHaveClass(/scrolled/, { timeout: 1000 });
  });

  // ── Hero ─────────────────────────────────────────────────
  test('hero section renders headline and CTAs', async ({ page }) => {
    const hero = page.locator('.hero');
    await expect(hero).toBeVisible();
    await expect(hero.locator('.hero-title')).toContainText('Intelligent');
    const ctaButtons = hero.locator('.btn');
    await expect(ctaButtons).toHaveCount(2);
    await expect(ctaButtons.first()).toContainText('Start a Project');
    await expect(ctaButtons.nth(1)).toContainText('View Our Work');
  });

  test('hero stats show correct values', async ({ page }) => {
    const stats = page.locator('.hero-stats .stat-item');
    await expect(stats).toHaveCount(3);
    await expect(stats.first().locator('.stat-num')).toContainText('150');
    await expect(stats.nth(1).locator('.stat-num')).toContainText('98');
    await expect(stats.nth(2).locator('.stat-num')).toContainText('4.2');
  });

  test('hero video background is present', async ({ page }) => {
    const heroVideo = page.locator('.hero .bg-video');
    await expect(heroVideo).toBeAttached();
    await expect(heroVideo).toHaveAttribute('autoplay');
    await expect(heroVideo).toHaveAttribute('muted');
    await expect(heroVideo).toHaveAttribute('loop');
  });

  // ── Marquee ──────────────────────────────────────────────
  test('marquee ticker contains service items', async ({ page }) => {
    const marquee = page.locator('.marquee-wrap');
    await expect(marquee).toBeVisible();
    await expect(marquee).toContainText('AI Agency');
    await expect(marquee).toContainText('Web Development');
    await expect(marquee).toContainText('SEO Optimization');
  });

  // ── Services Section ─────────────────────────────────────
  test('services grid shows 6 service cards', async ({ page }) => {
    const cards = page.locator('.services-section .service-card');
    await expect(cards).toHaveCount(6);
  });

  test('each service card has icon, title, description and CTA', async ({ page }) => {
    const card = page.locator('.service-card').first();
    await expect(card.locator('.sc-icon')).toBeVisible();
    await expect(card.locator('.sc-title')).toBeVisible();
    await expect(card.locator('.sc-desc')).toBeVisible();
    await expect(card.locator('.sc-cta')).toBeVisible();
  });

  test('services section has ambient video background', async ({ page }) => {
    const srvVideo = page.locator('.services-section video');
    await expect(srvVideo).toBeAttached();
    await expect(srvVideo).toHaveAttribute('autoplay');
    await expect(srvVideo).toHaveAttribute('muted');
  });

  // ── Process ──────────────────────────────────────────────
  test('process section shows 4 steps', async ({ page }) => {
    const steps = page.locator('.process-step');
    await expect(steps).toHaveCount(4);
    await expect(steps.nth(0).locator('.ps-num')).toContainText('01');
    await expect(steps.nth(3).locator('.ps-num')).toContainText('04');
  });

  // ── Why Us ───────────────────────────────────────────────
  test('why us section has video and 4 reason items', async ({ page }) => {
    const whySection = page.locator('.whyus-section');
    await expect(whySection.locator('video')).toBeAttached();
    await expect(whySection.locator('.reason-item')).toHaveCount(4);
  });

  test('why us metrics show 3 chips', async ({ page }) => {
    await expect(page.locator('.metric-chip')).toHaveCount(3);
  });

  // ── Tools ────────────────────────────────────────────────
  test('tools grid shows 16 tools', async ({ page }) => {
    await expect(page.locator('.tool-chip')).toHaveCount(16);
  });

  // ── Testimonials ─────────────────────────────────────────
  test('testimonials section shows 3 cards', async ({ page }) => {
    await expect(page.locator('.testi-card')).toHaveCount(3);
  });

  test('testimonials section has video background', async ({ page }) => {
    const testiVideo = page.locator('.testimonials-section video');
    await expect(testiVideo).toBeAttached();
    await expect(testiVideo).toHaveAttribute('muted');
  });

  // ── Pricing ──────────────────────────────────────────────
  test('pricing section shows 3 tiers', async ({ page }) => {
    await expect(page.locator('.pricing-card')).toHaveCount(3);
  });

  test('featured pricing card is highlighted', async ({ page }) => {
    const featured = page.locator('.pricing-card.featured');
    await expect(featured).toHaveCount(1);
    await expect(featured).toContainText('Growth');
  });

  // ── CTA Banner ───────────────────────────────────────────
  test('CTA banner has video background and booking button', async ({ page }) => {
    const cta = page.locator('.cta-section');
    await expect(cta.locator('video')).toBeAttached();
    await expect(cta.locator('.btn-primary')).toContainText('Book Free Strategy Call');
  });

  // ── Footer ───────────────────────────────────────────────
  test('footer has privacy policy and terms links', async ({ page }) => {
    await expect(page.locator('footer a[href="privacy.html"]')).toBeVisible();
    await expect(page.locator('footer a[href="terms.html"]')).toBeVisible();
  });

  test('footer has 3 column headings plus brand block', async ({ page }) => {
    // 3 named columns: Services, Company, Connect
    await expect(page.locator('footer .footer-col h4')).toHaveCount(3);
    // brand column has logo, not h4
    await expect(page.locator('footer .footer-brand .nav-logo')).toBeVisible();
  });

  // ── Navigation ───────────────────────────────────────────
  test('clicking Services nav link navigates to services page', async ({ page }) => {
    await page.locator('.nav-links a[href="services.html"]').click();
    await expect(page).toHaveURL(/services/);
  });

  test('clicking hero primary CTA navigates to contact page', async ({ page }) => {
    await page.locator('.hero .btn-primary').click();
    await expect(page).toHaveURL(/contact/);
  });

});
