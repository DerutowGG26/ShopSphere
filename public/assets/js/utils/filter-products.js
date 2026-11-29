export function filterProducts(products, searchTerm, selectedCategory) {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
        const matchesSearch = normalizedSearch === '' ||
            product.name.toLowerCase().includes(normalizedSearch) ||
            product.description.toLowerCase().includes(normalizedSearch);
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
}
//# sourceMappingURL=filter-products.js.map