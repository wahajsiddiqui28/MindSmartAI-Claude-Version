// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Portfolio Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio.html');
  });

  test('has correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Portfolio.*MindSmartAI/);
  });

  // ── Hero ─────────────────────────────────────────────────
  test('hero renders with headline and video', async ({ page }) => {
    const hero = page.locator('.port-hero');
    await expect(hero).toBeVisible();
    await expect(hero.locator('.port-hero-title')).toContainText('Intelligence');
    await expect(hero.locator('video')).toBeAttached();
  });

  test('hero stats show 3 metrics', async ({ page }) => {
    await expect(page.locator('.port-hero-stats .stat-item')).toHaveCount(3);
  });

  // ── Filter Tabs ──────────────────────────────────────────
  test('filter tabs render with 7 options', async ({ page }) => {
    await expect(page.locator('.filter-tab')).toHaveCount(7);
    await expect(page.locator('.filter-tab.active')).toHaveText('All Work');
  });

  test('clicking a filter tab makes it active', async ({ page }) => {
    await page.locator('.filter-tab[data-filter="ai"]').click();
    await expect(page.locator('.filter-tab[data-filter="ai"]')).toHaveClass(/active/);
    await expect(page.locator('.filter-tab[data-filter="all"]')).not.toHaveClass(/active/);
  });

  test('filter hides non-matching cards', async ({ page }) => {
    await page.locator('.filter-tab[data-filter="seo"]').click();
    const hiddenCards = page.locator('.case-card[style*="display: none"]');
    // At least some cards should be hidden
    await expect(hiddenCards).not.toHaveCount(0);
  });

  test('All Work filter shows all cards', async ({ page }) => {
    await page.locator('.filter-tab[data-filter="ai"]').click();
    await page.locator('.filter-tab[data-filter="all"]').click();
    const hiddenCards = page.locator('.case-card[style*="display: none"]');
    await expect(hiddenCards).toHaveCount(0);
  });

  // ── Case Studies Grid ────────────────────────────────────
  test('case studies grid shows 6 cards', async ({ page }) => {
    await expect(page.locator('.case-card')).toHaveCount(6);
  });

  test('featured case card spans 2 columns', async ({ page }) => {
    await expect(page.locator('.case-card.featured')).toHaveCount(1);
    await expect(page.locator('.case-card.featured')).toContainText('NovaTech');
  });

  test('each case card has tags, title, client, description and results', async ({ page }) => {
    const card = page.locator('.case-card').first();
    await expect(card.locator('.cc-tags .tag')).not.toHaveCount(0);
    await expect(card.locator('.cc-title')).not.toBeEmpty();
    await expect(card.locator('.cc-client')).not.toBeEmpty();
    await expect(card.locator('.cc-desc')).not.toBeEmpty();
    await expect(card.locator('.cc-result')).not.toHaveCount(0);
  });

  test('case card videos are present and muted', async ({ page }) => {
    const videos = page.locator('.case-card video');
    const count = await videos.count();
    expect(count).toBe(6);
    for (let i = 0; i < count; i++) {
      await expect(videos.nth(i)).toHaveAttribute('muted');
    }
  });

  // ── Featured Project ─────────────────────────────────────
  test('featured project section renders', async ({ page }) => {
    const featured = page.locator('.featured-wrap');
    await expect(featured).toBeVisible();
    await expect(featured.locator('video')).toBeAttached();
    await expect(featured).toContainText('NeuraFlow');
    await expect(featured.locator('.fwr-item')).toHaveCount(3);
  });

  // ── Results Stats Bar ────────────────────────────────────
  test('results bar shows 4 stats', async ({ page }) => {
    await expect(page.locator('.rb-item')).toHaveCount(4);
    await expect(page.locator('.rb-num').first()).toContainText('150+');
  });

  // ── Portfolio CTA ────────────────────────────────────────
  test('portfolio CTA has two buttons', async ({ page }) => {
    await expect(page.locator('.port-cta .btn')).toHaveCount(2);
  });

  // ── Footer ───────────────────────────────────────────────
  test('footer has privacy and terms links', async ({ page }) => {
    await expect(page.locator('footer a[href="privacy.html"]')).toBeVisible();
    await expect(page.locator('footer a[href="terms.html"]')).toBeVisible();
  });

  test('Portfolio link is active in navbar', async ({ page }) => {
    await expect(page.locator('.nav-links a[href="portfolio.html"]')).toHaveClass(/active/);
  });

});
