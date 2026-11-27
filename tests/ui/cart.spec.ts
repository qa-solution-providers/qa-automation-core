import { test, expect } from '../../src/fixtures/test-fixtures';
import users from '../../test-data/users.json';


test.describe('Cart Tests', () => {


    test('Add product to cart', async ({
          loginPage,
          productsPage,
          cartPage,
        }) => {
          await loginPage.navigate();

          await loginPage.login(
            users.validUser.username,
            users.validUser.password
          );

          await productsPage.addProductToCart('Sauce Labs Backpack');

          await productsPage.openCart();

          expect(await cartPage.getCartItemCount()).toBe(1);
        });

});

