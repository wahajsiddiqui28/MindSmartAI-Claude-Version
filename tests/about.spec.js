// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('About Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/about.html');
  });

  test('has correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/About.*MindSmartAI/);
  });

  // ── Hero ─────────────────────────────────────────────────
  test('hero renders with video and headline', async ({ page }) => {
    const hero = page.locator('.about-hero');
    await expect(hero).toBeVisible();
    await expect(hero.locator('.about-hero-title')).toContainText('Obsess');
    const video = hero.locator('video');
    await expect(video).toBeAttached();
    await expect(video).toHaveAttribute('autoplay');
    await expect(video).toHaveAttribute('muted');
  });

  test('hero stats show 4 items', async ({ page }) => {
    await expect(page.locator('.about-hero-stats .stat-item')).toHaveCount(4);
  });

  // ── Mission / Story ──────────────────────────────────────
  test('mission section has video and 4 milestones', async ({ page }) => {
    const mission = page.locator('.mission-section');
    await expect(mission.locator('video')).toBeAttached();
    await expect(mission.locator('.milestone')).toHaveCount(4);
    await expect(mission.locator('.milestone .ms-year').first()).toContainText('2021');
    await expect(mission.locator('.milestone .ms-year').last()).toContainText('2024');
  });

  // ── Team ─────────────────────────────────────────────────
  test('team section shows 8 members', async ({ page }) => {
    await expect(page.locator('.team-card')).toHaveCount(8);
  });

  test('each team card has name, role and bio', async ({ page }) => {
    const card = page.locator('.team-card').first();
    await expect(card.locator('.tc-name')).toContainText('Fahad Ahmed');
    await expect(card.locator('.tc-role')).toContainText('CEO');
    await expect(card.locator('.tc-bio')).not.toBeEmpty();
  });

  // ── Metrics ──────────────────────────────────────────────
  test('metrics section shows 4 numbers', async ({ page }) => {
    await expect(page.locator('.metric-box')).toHaveCount(4);
    await expect(page.locator('.mb-num').first()).toContainText('150');
  });

  // ── Values ───────────────────────────────────────────────
  test('values section shows 6 cards', async ({ page }) => {
    await expect(page.locator('.value-card')).toHaveCount(6);
  });

  test('each value card has icon, title and description', async ({ page }) => {
    const card = page.locator('.value-card').first();
    await expect(card.locator('.vc-icon')).not.toBeEmpty();
    await expect(card.locator('.vc-title')).not.toBeEmpty();
    await expect(card.locator('.vc-desc')).not.toBeEmpty();
  });

  // ── CTA ──────────────────────────────────────────────────
  test('about CTA has two action buttons', async ({ page }) => {
    const cta = page.locator('.about-cta');
    await expect(cta.locator('.btn')).toHaveCount(2);
    await expect(cta.locator('.btn-primary')).toContainText('Start a Project');
  });

  // ── Footer ───────────────────────────────────────────────
  test('footer has privacy and terms links', async ({ page }) => {
    await expect(page.locator('footer a[href="privacy.html"]')).toBeVisible();
    await expect(page.locator('footer a[href="terms.html"]')).toBeVisible();
  });

  test('About link is active in navbar', async ({ page }) => {
    await expect(page.locator('.nav-links a[href="about.html"]')).toHaveClass(/active/);
  });

});
