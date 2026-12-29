import { expect, test } from './fixtures';
import { PASSWORD, USERS } from '../utils/config';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('standard user can log in successfully', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard, PASSWORD);
    await inventoryPage.waitUntilLoaded();
    await expect(inventoryPage.productNames.first()).toHaveText('Sauce Labs Backpack');
  });

  test('invalid credentials show an error message', async ({ loginPage }) => {
    await loginPage.login('invalid_user', 'wrong_password');
    await expect(loginPage.error).toContainText('do not match');
  });

  test('locked out user cannot log in', async ({ loginPage }) => {
    await loginPage.login(USERS.locked, PASSWORD);
    await expect(loginPage.error).toContainText('locked out');
  });

  test('login fails when password is empty', async ({ loginPage }) => {
    await loginPage.login(USERS.standard, '');
    await expect(loginPage.error).toContainText('Password is required');
  });

  test('login fails when username is empty', async ({ loginPage }) => {
    await loginPage.login('', PASSWORD);
    await expect(loginPage.error).toContainText('Username is required');
  });
});
