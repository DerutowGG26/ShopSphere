import type { Product } from '../types/product.js';

export interface CartItem {
    product: Product;
    quantity: number;
}

export class Cart {
    private items: CartItem[] = [];

    addProduct(product: Product): void {
        const existingItem = this.items.find(
            (item) => item.product.id === product.id,
        );

        if (existingItem) {
            existingItem.quantity += 1;
            return;
        }

        this.items.push({
            product,
            quantity: 1,
        });
    }

    removeProduct(productId: number): void {
        const item = this.items.find(
            (cartItem) => cartItem.product.id === productId,
        );

        if (!item) {
            return;
        }

        item.quantity -= 1;

        if (item.quantity === 0) {
            this.removeItem(productId);
        }
    }

    removeItem(productId: number): void {
        this.items = this.items.filter(
            (item) => item.product.id !== productId,
        );
    }

    getItems(): CartItem[] {
        return this.items.map((item) => ({ ...item }));
    }

    getProductQuantity(productId: number): number {
        const item = this.items.find(
            (cartItem) => cartItem.product.id === productId,
        );

        return item?.quantity ?? 0;
    }

    getTotal(): number {
        const total = this.items.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0,
        );

        return Number(total.toFixed(2));
    }

    getCount(): number {
        return this.items.reduce(
            (count, item) => count + item.quantity,
            0,
        );
    }
}