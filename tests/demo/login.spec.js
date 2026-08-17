import { test, expect } from '@playwright/test';
import { Loginpage } from '../../page/login';

test('test', async ({ page }) => {
  const login = new Loginpage(page);
  await login.gotologinpage();
  await login.login('tomsmith', 'SuperSecretPassword!');
  await page.pause();
  // await page.goto('https://the-internet.herokuapp.com/login');
  // await page.getByRole('textbox', { name: 'Username' }).click();
  // await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  // await page.getByRole('textbox', { name: 'Password' }).click();
  // await page.getByRole('textbox', { name: 'Password' }).click();
  // await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  // await page.getByRole('button', { name: ' Login' }).click();
});
