import { test, expect } from '@playwright/test';

test('static build: fixtures, counters and filter without backend', async ({ page }) => {
  const errors = [];
  const apiRequests = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => {
    if (new URL(request.url()).pathname.startsWith('/api/')) apiRequests.push(request.url());
  });
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.locator('#leads-body tr')).toHaveCount(18);
  await expect(page.locator('#counters .counter')).toHaveCount(5);
  await page.getByRole('button', { name: 'qualified', exact: true }).click();
  await expect(page.locator('#leads-body tr')).toHaveCount(4);
  await expect(page.locator('#leads-body .badge.qualified')).toHaveCount(4);
  await page.getByRole('button', { name: 'todos', exact: true }).click();
  await expect(page.locator('#leads-body tr')).toHaveCount(18);
  expect(apiRequests).toEqual([]);
  expect(errors).toEqual([]);
});

test('static build: mobile layout and stylesheet', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.locator('#leads-body tr')).toHaveCount(18);
  await expect(page.locator('th').nth(2)).toBeHidden();
  await expect(page.locator('.topbar')).toHaveCSS('background-color', 'rgb(79, 70, 229)');
});

test('Express original: UI and API contracts', async ({ page, request }) => {
  await page.goto('http://127.0.0.1:3100/');
  await expect(page.locator('#leads-body tr')).toHaveCount(18);
  await page.getByRole('button', { name: 'qualified', exact: true }).click();
  await expect(page.locator('#leads-body tr')).toHaveCount(4);
  const health = await request.get('http://127.0.0.1:3100/health');
  expect(health.ok()).toBeTruthy();
  expect((await health.json()).status).toBe('ok');
  const filtered = await request.get('http://127.0.0.1:3100/api/leads?status=qualified');
  expect(await filtered.json()).toHaveLength(4);
  expect((await request.get('http://127.0.0.1:3100/api/leads?status=invalid')).status()).toBe(400);
  expect((await request.get('http://127.0.0.1:3100/api/missing')).status()).toBe(404);
});
