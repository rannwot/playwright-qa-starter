import { SORT_OPTIONS } from '../pages/inventory.page';
import { expect, test } from './fixtures';

test.describe('Inventory', () => {
  test('sort products by name A to Z', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy(SORT_OPTIONS.nameAsc);
    const names = await loggedInInventory.productNameList();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  test('sort products by name Z to A', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy(SORT_OPTIONS.nameDesc);
    const names = await loggedInInventory.productNameList();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('sort products by price low to high', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy(SORT_OPTIONS.priceAsc);
    const prices = await loggedInInventory.productPriceList();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sort products by price high to low', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy(SORT_OPTIONS.priceDesc);
    const prices = await loggedInInventory.productPriceList();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('find a product by name and add it to the cart', async ({ loggedInInventory, cartPage }) => {
    const productName = 'Sauce Labs Backpack';
    await loggedInInventory.addProductToCartByName(productName);
    expect(await loggedInInventory.cartCount()).toBe(1);

    await loggedInInventory.openCart();
    await cartPage.waitUntilLoaded();
    expect(await cartPage.itemNameList()).toContain(productName);
  });
});
