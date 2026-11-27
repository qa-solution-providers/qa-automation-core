import { test, expect } from '../../src/fixtures/test-fixtures';
import users from '../../test-data/users.json';


test.describe('Login Tests', () => {

test('Valid user login', async ({ loginPage, page, productsPage }) => {
  
  await loginPage.navigate();
  await loginPage.login(
    users.validUser.username,
    users.validUser.password
  );

  await expect(page).toHaveURL(productsPage.pageUrlPattern);
});

test('Invalid user login', async ({ loginPage }) => {
  await loginPage.navigate();

  await loginPage.login(
    users.invalidUser.username,
    users.invalidUser.password
  );

  await expect(loginPage.errorMessage).toHaveText(loginPage.errorMessageText);
  await expect(loginPage.errorMessage).toBeVisible();
});

});