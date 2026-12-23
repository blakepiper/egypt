import { expect, test } from '@playwright/test';

test('guests can open the birthday itinerary and find the archive', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1, name: 'Sydney’s 30th Birthday on the Nile' })).toBeVisible();

  const tripTabs = page.getByRole('navigation', { name: 'Main' });
  await expect(page.getByRole('button', { name: /Search/ })).toHaveCount(0);
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await tripTabs.getByRole('link', { name: 'FAQ & Links' }).click();
  await expect(page.getByRole('heading', { name: 'FAQ & Important Links' })).toBeVisible();
  await page.getByText('Which domestic flights is the group booking?', { exact: true }).click();
  await expect(page.getByText(/Aswan → Cairo: Friday.*12:20 p.m./)).toBeVisible();
  await page.reload();
  await expect(tripTabs.getByRole('link', { name: 'FAQ & Links' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('banner').getByRole('link', { name: 'Sydney’s 30th Birthday on the Nile' }).click();

  await page.getByRole('link', { name: /Thu, Jan 14.*Sydney’s 30th birthday/ }).click();
  const birthday = page.locator('#day-2027-01-14');
  await expect(birthday).toBeFocused();
  await expect(birthday).toContainText('Sydney’s 30th birthday');
  const postcard = birthday.locator('img');
  await expect.poll(() => postcard.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await page.reload();
  await expect(birthday).toBeInViewport();

  await page.getByRole('link', { name: /Trip details/ }).click();
  await expect(page.locator('#trip-details')).toBeFocused();
  await expect(page).toHaveURL(/itinerary\/#trip-details$/);
  await page.getByRole('link', { name: 'Learn About Ancient Egypt' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'The Living Archive' })).toBeVisible();
  await page.getByRole('link', { name: 'Browse the encyclopedia' }).click();
  await expect(page).toHaveURL(/wiki\/$/);
  await page.getByRole('banner').getByRole('link', { name: 'Back to trip' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /Sydney’s 30th Birthday/ })).toBeVisible();
});

test('trip plans work across navigation and reloads', async ({ page }) => {
  await page.goto('itinerary/');
  const first = page.locator('#day-2027-01-11');
  await expect(first).toContainText('Valley of the Kings');
  await expect(first).not.toContainText(/Karnak|El Hegz|lunch|KV[0-9]/i);
  await expect(page.locator('#day-2027-01-14')).toContainText('white party');
  await page.getByRole('navigation', { name: 'Main' }).getByText('Cairo Itinerary').click();
  await page.reload();
  await expect(page.getByText(/Grand Egyptian Museum/)).toBeVisible();
  const photos = page.locator('.cairo-photo img');
  await expect(photos).toHaveCount(4);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await page.getByRole('link', { name: 'Packing List' }).click();
  const outfit = page.getByRole('checkbox', { name: /White outfit/ });
  await outfit.check();
  await page.reload();
  await expect(outfit).toBeChecked();
  await outfit.uncheck();
  await page.getByRole('link', { name: 'FAQ & Links' }).click();
  await page.getByText('Which domestic flights is the group booking?').click();
  await expect(page.locator('.flight-image img')).toHaveCount(2);
  for (const image of await page.locator('.flight-image img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test.describe('itinerary without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the static page includes the birthday and departure day', async ({ page }) => {
    await page.goto('itinerary/');
    await expect(page.getByRole('heading', { level: 1, name: 'Cruise Itinerary' })).toBeVisible();
    await expect(page.locator('#day-2027-01-14')).toContainText('Sydney’s 30th birthday');
    await expect(page.locator('#day-2027-01-15')).toContainText('12:20 p.m. flight to Cairo');
    await page.goto('trip-details/');
    await expect(page).toHaveURL(/itinerary\/#trip-details$/);
    await expect(page.locator('#trip-details')).toContainText('Request a kayak');
    await page.goto('cairo/');
    await expect(page.getByText(/Grand Egyptian Museum/)).toBeVisible();
    await page.goto('packing/');
    await expect(page.getByText(/White outfit/)).toBeVisible();
    await page.goto('faq/');
    await expect(page.getByRole('heading', { name: 'FAQ & Important Links' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Official Egyptian e-visa portal' })).toBeVisible();
  });
});
