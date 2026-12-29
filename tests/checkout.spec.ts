import { expect, test } from './fixtures';

test.describe('Checkout', () => {
  test('complete checkout with a single item', async ({
    loggedInInventory,
    cartPage,
    checkoutPage,
  }) => {
    await loggedInInventory.addFirstProductToCart();
    await loggedInInventory.openCart();

    await cartPage.waitUntilLoaded();
    expect(await cartPage.itemCount()).toBe(1);
    await cartPage.proceedToCheckout();

    await checkoutPage.fillShippingInfo('Jane', 'Doe', '90210');
    expect(await checkoutPage.overviewTitle()).toBe('Checkout: Overview');
    expect(await checkoutPage.subtotalAmount()).toBeGreaterThan(0);

    await checkoutPage.finishOrder();
    expect(await checkoutPage.completionMessage()).toBe('Thank you for your order!');
  });

  test('checkout with multiple items keeps the cart count', async ({
    loggedInInventory,
    cartPage,
    checkoutPage,
  }) => {
    const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt'];
    for (const product of products) {
      await loggedInInventory.addProductToCartByName(product);
    }

    expect(await loggedInInventory.cartCount()).toBe(3);
    await loggedInInventory.openCart();
    await cartPage.waitUntilLoaded();
    expect(await cartPage.itemCount()).toBe(3);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo('John', 'Smith', '10001');
    await checkoutPage.finishOrder();
    expect(await checkoutPage.completionMessage()).toContain('Thank you');
  });

  for (const scenario of [
    { firstName: '', lastName: 'Doe', postalCode: '90210', missing: 'First Name' },
    { firstName: 'Jane', lastName: '', postalCode: '90210', missing: 'Last Name' },
    { firstName: 'Jane', lastName: 'Doe', postalCode: '', missing: 'Postal Code' },
  ]) {
    test(`checkout requires ${scenario.missing.toLowerCase()}`, async ({
      loggedInInventory,
      cartPage,
      checkoutPage,
    }) => {
      await loggedInInventory.addFirstProductToCart();
      await loggedInInventory.openCart();
      await cartPage.proceedToCheckout();

      await checkoutPage.fillShippingInfo(scenario.firstName, scenario.lastName, scenario.postalCode);
      await expect(checkoutPage.error).toContainText(`${scenario.missing} is required`);
    });
  }
});
