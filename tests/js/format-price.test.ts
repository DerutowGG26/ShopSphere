import { describe, it, expect } from '@jest/globals';
import { formatPrice } from '../../frontend/src/ts/utils/format-price';

describe('formatPrice', () => {
    it('formats a price in Polish złoty', () => {
        const result = formatPrice(99.99);

        expect(result).toContain('99,99');
        expect(result).toContain('zł');
    });

    it('formats zero correctly', () => {
        expect(formatPrice(0)).toContain('0,00');
    });

    it('rejects negative prices', () => {
        expect(() => formatPrice(-10)).toThrow(
            'Price must be a non-negative finite number',
        );
    });

    it('rejects invalid numbers', () => {
        expect(() => formatPrice(Number.NaN)).toThrow();
        expect(() => formatPrice(Number.POSITIVE_INFINITY)).toThrow();
    });
});
