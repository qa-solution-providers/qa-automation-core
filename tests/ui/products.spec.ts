import { test, expect } from '../../src/fixtures/test-fixtures';
import users from '../../test-data/users.json';

test.beforeEach(async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.login(
    users.validUser.username,
    users.validUser.password
  );
});

test.describe('Products Page Tests', () => {

      test('Verify product listing', async ({ productsPage }) => {
          await expect(productsPage.pageTitle).toHaveText('Products');
          expect(await productsPage.getProductCount()).toBe(6);
      });

      test('Sort products by price', async ({ productsPage }) => {
          await productsPage.sortProducts('lohi');
          await expect(productsPage.sortDropdown).toHaveValue('lohi');
      });
});