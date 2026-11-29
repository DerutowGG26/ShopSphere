export const productCategories = [
    'Electronics',
    'Home',
    'Accessories',
    'Lifestyle',
] as const;

export type ProductCategory = (typeof productCategories)[number];

export type ProductCategoryFilter = ProductCategory | 'All';

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    category: ProductCategory;
}