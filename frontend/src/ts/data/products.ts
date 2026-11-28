import type { Product } from '../types/product.js';

export const products: Product[] = [
    {
        id: 1,
        name: 'Minimalist Desk Lamp',
        description: 'Modern desk lamp with a clean design.',
        price: 129.99,
        image: 'assets/images/lamp.jpg',
    },
    {
        id: 2,
        name: 'Wireless Headphones',
        description: 'Comfortable headphones for everyday use.',
        price: 249.99,
        image: 'assets/images/headphones.jpg',
    },
    {
        id: 3,
        name: 'Ceramic Coffee Mug',
        description: 'Elegant ceramic mug for your morning coffee.',
        price: 39.99,
        image: 'assets/images/mug.jpg',
    },
    {
        id: 4,
        name: 'Modern Backpack',
        description: 'Practical backpack for work and travel.',
        price: 179.99,
        image: 'assets/images/backpack.jpg',
    },
];