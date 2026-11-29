import type { Product, ProductCategoryFilter } from '../types/product.js';

export function filterProducts(
    products: Product[],
    searchTerm: string,
    selectedCategory: ProductCategoryFilter,
): Product[] {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
        const matchesSearch =
            normalizedSearch === '' ||
            product.name.toLowerCase().includes(normalizedSearch) ||
            product.description.toLowerCase().includes(normalizedSearch);

        const matchesCategory =
            selectedCategory === 'All' || product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });
}