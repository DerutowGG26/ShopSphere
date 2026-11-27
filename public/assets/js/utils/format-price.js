export function formatPrice(price) {
    if (!Number.isFinite(price) || price < 0) {
        throw new Error('Price must be a non-negative finite number');
    }
    return new Intl.NumberFormat('pl-PL', {
        style: 'currency',
        currency: 'PLN',
    }).format(price);
}
//# sourceMappingURL=format-price.js.map