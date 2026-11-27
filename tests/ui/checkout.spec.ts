import { test, expect } from '../../src/fixtures/test-fixtures';
import users from '../../test-data/users.json';


test.describe('Checkout Tests', () => {

    test('Complete product checkout', async ({
      loginPage,
      productsPage,
      cartPage,
      checkoutPage,
    }) => {
      await loginPage.navigate();

      await loginPage.login(
        users.validUser.username,
        users.validUser.password
      );

      await productsPage.addProductToCart('Sauce Labs Backpack');

      await productsPage.openCart();

      await cartPage.checkout();

      await checkoutPage.enterCheckoutDetails(
        users.checkoutUser.firstName,
        users.checkoutUser.lastName,
        users.checkoutUser.postalCode
      );

      await checkoutPage.finishOrder();

      await expect(checkoutPage.confirmationMessage)
        .toHaveText(checkoutPage.confirmationMessageText);
    });

});