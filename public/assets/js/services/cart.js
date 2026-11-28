export class Cart {
    items = [];
    addProduct(product) {
        this.items.push(product);
    }
    removeProduct(productId) {
        const productIndex = this.items.findIndex((item) => item.id === productId);
        if (productIndex !== -1) {
            this.items.splice(productIndex, 1);
        }
    }
    getItems() {
        return [...this.items];
    }
    getTotal() {
        return Number(this.items.reduce((total, item) => total + item.price, 0).toFixed(2));
    }
    getCount() {
        return this.items.length;
    }
}
//# sourceMappingURL=cart.js.map