import type { Product } from '../types/product.js';

export class Cart {
    private items: Product[] = [];

    addProduct(product: Product): void {
        this.items.push(product);
    }

    removeProduct(productId: number): void {
        const productIndex = this.items.findIndex((item) => item.id === productId);

        if (productIndex !== -1) {
            this.items.splice(productIndex, 1);
        }
    }

    getItems(): Product[] {
        return [...this.items];
    }

    getTotal(): number {
        return Number(this.items.reduce((total, item) => total + item.price, 0).toFixed(2));
    }

    getCount(): number {
        return this.items.length;
    }
}