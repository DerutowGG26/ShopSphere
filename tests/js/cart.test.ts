import { beforeEach, describe, expect, test } from '@jest/globals';
import { Cart } from '../../frontend/src/ts/services/cart';
import type { Product } from '../../frontend/src/ts/types/product';

describe('Cart', () => {
    let cart: Cart;

    const product: Product = {
    id: 1,
    name: 'Desk Lamp',
    description: 'Modern desk lamp',
    price: 129.99,
    image: 'assets/images/lamp.jpg',
    category: 'Home',
};

    beforeEach(() => {
        cart = new Cart();
    });

    test('should add a product to the cart', () => {
        cart.addProduct(product);

        expect(cart.getItems()).toHaveLength(1);
        expect(cart.getCount()).toBe(1);
    });

    test('should group repeated products into one cart item', () => {
        cart.addProduct(product);
        cart.addProduct(product);
        cart.addProduct(product);

        expect(cart.getItems()).toHaveLength(1);
        expect(cart.getItems()[0].quantity).toBe(3);
        expect(cart.getCount()).toBe(3);
    });

    test('should decrease product quantity by one', () => {
        cart.addProduct(product);
        cart.addProduct(product);

        cart.removeProduct(product.id);

        expect(cart.getItems()).toHaveLength(1);
        expect(cart.getItems()[0].quantity).toBe(1);
        expect(cart.getCount()).toBe(1);
    });

    test('should remove the item when its quantity reaches zero', () => {
        cart.addProduct(product);

        cart.removeProduct(product.id);

        expect(cart.getItems()).toHaveLength(0);
        expect(cart.getCount()).toBe(0);
    });

    test('should remove the entire product position', () => {
        cart.addProduct(product);
        cart.addProduct(product);

        cart.removeItem(product.id);

        expect(cart.getItems()).toHaveLength(0);
        expect(cart.getCount()).toBe(0);
    });

    test('should calculate the total price with quantities', () => {
        cart.addProduct(product);
        cart.addProduct(product);
        cart.addProduct({
            ...product,
            id: 2,
            price: 50,
        });

        expect(cart.getTotal()).toBe(309.98);
    });

    test('should return zero for an empty cart', () => {
        expect(cart.getTotal()).toBe(0);
    });

    test('should not fail when removing a non-existing product', () => {
        cart.removeProduct(999);
        cart.removeItem(999);

        expect(cart.getCount()).toBe(0);
    });

    test('should return a copy of cart items', () => {
        cart.addProduct(product);

        const items = cart.getItems();
        items.pop();

        expect(cart.getCount()).toBe(1);
    });
});