export class Cart {
    items = [];
    addProduct(product) {
        const existingItem = this.items.find((item) => item.product.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
            return;
        }
        this.items.push({
            product,
            quantity: 1,
        });
    }
    removeProduct(productId) {
        const item = this.items.find((cartItem) => cartItem.product.id === productId);
        if (!item) {
            return;
        }
        item.quantity -= 1;
        if (item.quantity === 0) {
            this.removeItem(productId);
        }
    }
    removeItem(productId) {
        this.items = this.items.filter((item) => item.product.id !== productId);
    }
    getItems() {
        return this.items.map((item) => ({ ...item }));
    }
    getProductQuantity(productId) {
        const item = this.items.find((cartItem) => cartItem.product.id === productId);
        return item?.quantity ?? 0;
    }
    getTotal() {
        const total = this.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        return Number(total.toFixed(2));
    }
    getCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }
}
//# sourceMappingURL=cart.js.map