# ShopSphere

A modern and responsive online store built as an educational team project for the Rolling Scopes School.

## Project overview

ShopSphere is a frontend e-commerce application designed to provide a simple and comfortable shopping experience. Users can browse products, search and filter the catalog, view product details, and manage their shopping cart.

The project focuses on clean code, modular architecture, responsive design, and automated testing.

## Features

- Product catalog with 30 products
- Product images and descriptions
- Product search by name
- Filtering by product category
- Product details modal
- Add products to the shopping cart
- Remove products from the cart
- Change product quantities
- Automatic grouping of identical products in the cart
- Automatic cart total calculation
- Responsive interface
- About Us page

## Technology stack

- HTML5
- CSS3
- TypeScript
- JavaScript (compiled from TypeScript)
- Jest
- ESLint
- Prettier
- Git and GitHub

## Project structure

```text
ShopSphere/
├── public/
│   ├── assets/
│   │   ├── css/
│   │   ├── js/
│   │   └── images/
│   │       └── products/
│   └── index.html
├── frontend/
│   └── src/
│       └── ts/
│           ├── data/
│           ├── services/
│           ├── types/
│           ├── utils/
│           └── app.ts
├── tests/
│   └── js/
├── docs/
├── scripts/
├── package.json
├── tsconfig.json
└── jest.config.js
```

## Getting started

### Requirements

- Node.js
- npm
- XAMPP (Apache)

### Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Place the project inside your XAMPP `htdocs` directory.
4. Start Apache using the XAMPP Control Panel.
5. Open the application:

```text
http://localhost/ShopSphere/public/
```

### Development commands

Build TypeScript:

```bash
npm run build
```

Check TypeScript types:

```bash
npm run typecheck
```

Run tests:

```bash
npm test -- --runInBand
```

Run ESLint:

```bash
npm run lint
```

Check formatting:

```bash
npm run format:check
```

## Testing

The project uses Jest for unit testing.

Tests cover:

- Shopping cart functionality
- Product filtering
- Price formatting

## Project status

The frontend application and its core shopping functionality are implemented. The project is being developed as part of the Rolling Scopes School team project.

## License

This project was created for educational purposes.