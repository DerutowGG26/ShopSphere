export function formatPrice(price: number): string {
    if (!Number.isFinite(price) || price < 0) {
        throw new Error('Price must be a non-negative finite number');
    }

    return new Intl.NumberFormat('pl-PL', {
        style: 'currency',
        currency: 'PLN',
    }).format(price);
}
