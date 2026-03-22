// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Contact Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/contact.html');
  });

  test('has correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Contact.*MindSmartAI/);
  });

  // ── Hero ─────────────────────────────────────────────────
  test('hero renders with headline and video', async ({ page }) => {
    const hero = page.locator('.contact-hero');
    await expect(hero).toBeVisible();
    await expect(hero.locator('.contact-hero-title')).toContainText('Exceptional');
    await expect(hero.locator('video')).toBeAttached();
    await expect(hero.locator('video')).toHaveAttribute('muted');
  });

  // ── Contact Info ─────────────────────────────────────────
  test('contact details show 4 items', async ({ page }) => {
    await expect(page.locator('.cd-item')).toHaveCount(4);
  });

  test('social links render', async ({ page }) => {
    await expect(page.locator('.social-link')).toHaveCount(4);
  });

  // ── Contact Form ─────────────────────────────────────────
  test('contact form has all required fields', async ({ page }) => {
    const form = page.locator('#contactForm');
    await expect(form).toBeVisible();
    await expect(form.locator('#firstName')).toBeVisible();
    await expect(form.locator('#lastName')).toBeVisible();
    await expect(form.locator('#email')).toBeVisible();
    await expect(form.locator('#service')).toBeVisible();
    await expect(form.locator('#message')).toBeVisible();
    await expect(form.locator('button[type="submit"]')).toBeVisible();
  });

  test('form fields accept input', async ({ page }) => {
    await page.locator('#firstName').fill('John');
    await page.locator('#lastName').fill('Smith');
    await page.locator('#email').fill('john@example.com');
    await page.locator('#service').selectOption('web');
    await page.locator('#message').fill('I would like to discuss a web development project.');

    await expect(page.locator('#firstName')).toHaveValue('John');
    await expect(page.locator('#lastName')).toHaveValue('Smith');
    await expect(page.locator('#email')).toHaveValue('john@example.com');
    await expect(page.locator('#service')).toHaveValue('web');
    await expect(page.locator('#message')).toHaveValue('I would like to discuss a web development project.');
  });

  test('form submits and shows success message', async ({ page }) => {
    await page.locator('#firstName').fill('John');
    await page.locator('#lastName').fill('Smith');
    await page.locator('#email').fill('john@example.com');
    await page.locator('#service').selectOption('ai');
    await page.locator('#message').fill('Interested in AI automation for my business.');

    await page.locator('button[type="submit"]').click();

    // Success state should appear within 2 seconds
    await expect(page.locator('#formSuccess')).toBeVisible({ timeout: 2500 });
    await expect(page.locator('#formSuccess .fs-title')).toContainText('Message Sent');
    // Form should be hidden
    await expect(page.locator('#contactForm')).toBeHidden();
  });

  // ── Booking Section ──────────────────────────────────────
  test('booking section renders with perks list', async ({ page }) => {
    const booking = page.locator('.booking-section');
    await expect(booking).toBeVisible();
    await expect(booking.locator('.booking-perk')).toHaveCount(4);
    await expect(booking.locator('.btn-primary')).toBeVisible();
  });

  // ── FAQ ──────────────────────────────────────────────────
  test('FAQ shows 7 questions', async ({ page }) => {
    await expect(page.locator('.faq-item')).toHaveCount(7);
  });

  test('FAQ accordion opens and closes on click', async ({ page }) => {
    const firstItem = page.locator('.faq-item').first();
    // Initially closed
    await expect(firstItem).not.toHaveClass(/open/);

    // Click to open
    await firstItem.locator('.faq-question').click();
    await expect(firstItem).toHaveClass(/open/);

    // Click again to close
    await firstItem.locator('.faq-question').click();
    await expect(firstItem).not.toHaveClass(/open/);
  });

  test('opening one FAQ closes previously open FAQ', async ({ page }) => {
    const first = page.locator('.faq-item').first();
    const second = page.locator('.faq-item').nth(1);

    await first.locator('.faq-question').click();
    await expect(first).toHaveClass(/open/);

    await second.locator('.faq-question').click();
    await expect(second).toHaveClass(/open/);
    await expect(first).not.toHaveClass(/open/);
  });

  // ── Office Info ──────────────────────────────────────────
  test('office section shows 3 offices', async ({ page }) => {
    await expect(page.locator('.office-card')).toHaveCount(3);
    await expect(page.locator('.office-card').first().locator('.oc-city')).toContainText('Dubai');
  });

  // ── Footer ───────────────────────────────────────────────
  test('footer has privacy and terms links', async ({ page }) => {
    await expect(page.locator('footer a[href="privacy.html"]')).toBeVisible();
    await expect(page.locator('footer a[href="terms.html"]')).toBeVisible();
  });

});
