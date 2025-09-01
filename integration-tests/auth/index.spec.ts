import { test, expect } from '@playwright/test';

test('Validation sign in', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.getByRole('button', { name: 'Войти' }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('wrongemail');
  await page.getByRole('textbox', { name: 'Пароль' }).click();
  await page.getByRole('textbox', { name: 'Пароль' }).fill('min');
  await page.getByRole('main').getByRole('button', { name: 'Войти' }).click();
  await expect(page.getByText('Некорректный email')).toBeVisible();
  await expect(page.getByText('Минимум 8 символов')).toBeVisible();
});

test('Admin sign in', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.getByRole('button', { name: 'Войти' }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('wotojow572@minduls.com');
  await page.getByRole('textbox', { name: 'Пароль' }).click();
  await page.getByRole('textbox', { name: 'Пароль' }).fill('12341234');
  await page.getByRole('main').getByRole('button', { name: 'Войти' }).click();
  await expect(page.getByRole('link', { name: 'name wotojow572@minduls.com' })).toBeVisible();
  await expect(page.getByText('Администратор')).toBeVisible();
});

test('User sign in', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.getByRole('button', { name: 'Войти' }).click();
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('kirijag946@boyaga.com');
  await page.getByRole('textbox', { name: 'Пароль' }).click();
  await page.getByRole('textbox', { name: 'Пароль' }).fill('12341234');
  await page.getByRole('main').getByRole('button', { name: 'Войти' }).click();
  await page.getByRole('link', { name: 'kirijag946@boyaga.com' }).click();
  await expect(page.getByText('Пользователь')).toBeVisible();
  await expect(page.getByRole('link', { name: 'kirijag946@boyaga.com' })).toBeVisible();
  await page.getByRole('link', { name: 'Профиль' }).click();
  await expect(page.getByRole('heading', { name: 'Настройки профиля' })).toBeVisible();
});
