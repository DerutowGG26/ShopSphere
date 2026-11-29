import { describe, expect, test } from '@jest/globals';
import { filterProducts } from '../../frontend/src/ts/utils/filter-products';
import type { Product } from '../../frontend/src/ts/types/product';

const testProducts: Product[] = [
    {
        id: 1,
        name: 'Wireless Headphones',
        description: 'Comfortable wireless headphones.',
        price: 249.99,
        image: '',
        category: 'Electronics',
    },
    {
        id: 2,
        name: 'Ceramic Coffee Mug',
        description: 'Elegant coffee mug.',
        price: 39.99,
        image: '',
        category: 'Home',
    },
    {
        id: 3,
        name: 'Modern Backpack',
        description: 'Practical backpack for travel.',
        price: 179.99,
        image: '',
        category: 'Accessories',
    },
];

describe('filterProducts', () => {
    test('should return all products when search and category are empty', () => {
        expect(filterProducts(testProducts, '', 'All')).toHaveLength(3);
    });

    test('should search products by name', () => {
        const result = filterProducts(testProducts, 'headphones', 'All');

        expect(result).toHaveLength(1);
        expect(result[0].id).toBe(1);
    });

    test('should ignore uppercase and lowercase differences', () => {
        const result = filterProducts(testProducts, 'WIRELESS', 'All');

        expect(result).toHaveLength(1);
        expect(result[0].name).toBe('Wireless Headphones');
    });

    test('should search products by description', () => {
        const result = filterProducts(testProducts, 'travel', 'All');

        expect(result).toHaveLength(1);
        expect(result[0].id).toBe(3);
    });

    test('should filter products by category', () => {
        const result = filterProducts(testProducts, '', 'Home');

        expect(result).toHaveLength(1);
        expect(result[0].id).toBe(2);
    });

    test('should combine search and category filters', () => {
        const result = filterProducts(testProducts, 'wireless', 'Electronics');

        expect(result).toHaveLength(1);
        expect(result[0].id).toBe(1);
    });

    test('should return an empty array when no product matches', () => {
        expect(filterProducts(testProducts, 'gaming chair', 'All')).toEqual([]);
    });
});