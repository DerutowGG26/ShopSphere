import { products } from './data/products.js';
import { Cart } from './services/cart.js';
import { filterProducts } from './utils/filter-products.js';
import type { ProductCategoryFilter } from './types/product.js';

const cart = new Cart();

const productList = document.querySelector<HTMLDivElement>('#product-list');
const cartContent = document.querySelector<HTMLDivElement>('#cart-content');
const cartCount = document.querySelector<HTMLSpanElement>('#cart-count');

const productSearch = document.querySelector<HTMLInputElement>('#product-search');
const categoryFilter = document.querySelector<HTMLSelectElement>('#category-filter');
const resultsCount = document.querySelector<HTMLParagraphElement>('#results-count');
const productModal = document.querySelector<HTMLDialogElement>('#product-modal');
const productModalContent = document.querySelector<HTMLDivElement>('#product-model-content');


const formatMoney = (amount: number): string =>
    new Intl.NumberFormat('en-PL', {
        style: 'currency',
        currency: 'PLN',
    }).format(amount);

function openProductDetails(productId: number): void {
    if (!productModal || !productModalContent) {
        return;
    }

    const product = products.find((item) => item.id === productId);

    if (!product) {
        return;
    }

    const quantity = cart.getProductQuantity(product.id);

    const imageStyle = product.image
        ? `background-image: url('${product.image}')`
        : '';

    productModalContent.innerHTML = `
        <button
            class="modal-close"
            data-modal-close
            type="button"
            aria-label="Close product details"
        >
            ×
        </button>

        <div class="modal-layout">
            <div
                class="modal-image"
                style="${imageStyle}"
                role="img"
                aria-label="${product.name}"
            >
                ${
                    product.image
                        ? ''
                        : '<span class="modal-image-placeholder">Image coming soon</span>'
                }
            </div>

            <div class="modal-details">
                <p class="eyebrow">${product.category}</p>

                <h2 id="modal-product-name">${product.name}</h2>

                <p class="modal-description">
                    ${product.description}
                </p>

                <div class="modal-price">
                    ${formatMoney(product.price)}
                </div>

                <p class="modal-cart-status">
                    In your cart: <strong>${quantity}</strong>
                </p>

                <button
                    class="button button-dark modal-add-button"
                    data-modal-add="${product.id}"
                    type="button"
                >
                    Add to cart
                </button>
            </div>
        </div>
    `;

    productModal.showModal();
}

function showPage(pageName: string): void {
    document.querySelectorAll<HTMLElement>('.page').forEach((page) => {
        page.classList.toggle('hidden', page.id !== `${pageName}-page`);
    });

    document.querySelectorAll<HTMLElement>('.nav-link').forEach((link) => {
        link.classList.toggle('active', link.dataset.page === pageName);
    });

    if (pageName === 'cart') {
        renderCart();
    }
}

function renderProducts(): void {
    if (!productList) {
        return;
    }

    const searchTerm = productSearch?.value ?? '';
    const selectedCategory = (categoryFilter?.value ?? 'All') as ProductCategoryFilter;

    const filteredProducts = filterProducts(products, searchTerm, selectedCategory);

    if (resultsCount) {
        resultsCount.textContent = `${filteredProducts.length} products`;
    }

    if (filteredProducts.length === 0) {
        productList.innerHTML = `
            <div class="no-products">
                <h2>No products found</h2>
                <p>Try another search or select a different category.</p>
            </div>
        `;

        return;
    }

    productList.innerHTML = filteredProducts
        .map((product, index) => {
            const quantity = cart.getProductQuantity(product.id);

            const imageStyle = product.image
                ? `background-image: url('${product.image}')`
                : '';

            return `
                <article class="product-card">
                    <div
                        class="product-image"
                        style="${imageStyle}"
                        role="img"
                        aria-label="${product.name}"
                    >
                        <span class="product-image-number">
                            ${String(index + 1).padStart(2, '0')}
                        </span>

                        <span class="product-category-label">
                            ${product.category}
                        </span>

                        ${
                            product.image
                                ? ''
                                : '<span class="image-placeholder">Image coming soon</span>'
                        }
                    </div>

                    <div class="product-info">
                        <div>
                            <h2>${product.name}</h2>
                            <p>${product.description}</p>
                        </div>

                        <div class="product-cart-status ${quantity === 0 ? 'hidden' : ''}">
                            In cart: <strong>${quantity}</strong>
                        </div>

                        <div class="product-bottom">
                            <span class="product-price">
                                ${formatMoney(product.price)}
                            </span>

                            <div class="product-actions">
                                <button
                                    class="button button-light"
                                    data-details="${product.id}"
                                    type="button"
                                >
                                    Details
                                </button>

                                <button
                                    class="button button-dark add-to-cart"
                                    data-add="${product.id}"
                                    type="button"
                                >
                                    Add to cart
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            `;
        })
        .join('');
}

function renderCart(): void {
    if (!cartContent || !cartCount) {
        return;
    }

    const items = cart.getItems();

    cartCount.textContent = String(cart.getCount());

    if (items.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Discover our collection and find something you love.</p>

                <button
                    class="button button-dark"
                    data-page="shop"
                    type="button"
                >
                    Explore products
                </button>
            </div>
        `;

        return;
    }

    const cartItems = items
        .map(
            ({ product, quantity }) => `
                <article class="cart-item">
                    <div class="cart-item-info">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                    </div>

                    <div class="cart-quantity">
                        <button
                            class="quantity-button"
                            data-decrease="${product.id}"
                            type="button"
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>

                        <span class="quantity-value">${quantity}</span>

                        <button
                            class="quantity-button"
                            data-increase="${product.id}"
                            type="button"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>
                    </div>

                    <div class="cart-item-actions">
                        <span class="cart-item-price">
                            ${formatMoney(product.price * quantity)}
                        </span>

                        <button
                            class="remove-button"
                            data-remove-item="${product.id}"
                            type="button"
                        >
                            Remove
                        </button>
                    </div>
                </article>
            `,
        )
        .join('');

    cartContent.innerHTML = `
        <div class="cart-items">
            ${cartItems}
        </div>

        <div class="cart-summary">
            <div class="cart-total">
                <span>Total</span>
                <strong>${formatMoney(cart.getTotal())}</strong>
            </div>

            <button
                class="button button-dark"
                data-page="shop"
                type="button"
            >
                Continue shopping
            </button>
        </div>
    `;
}

productSearch?.addEventListener('input', renderProducts);
categoryFilter?.addEventListener('change', renderProducts);

document.addEventListener('click', (event: MouseEvent) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const pageLink = event.target.closest<HTMLElement>('[data-page]');

    if (pageLink) {
        event.preventDefault();
        showPage(pageLink.dataset.page ?? 'about');
        return;
    }

    const closeButton = event.target.closest<HTMLButtonElement>('[data-modal-close]');

    if (closeButton) {
        productModal?.close();
        return;
    }

    const detailsButton = event.target.closest<HTMLButtonElement>('[data-details]');

    if (detailsButton) {
        openProductDetails(Number(detailsButton.dataset.details));
        return;
    }

    const addButton = event.target.closest<HTMLButtonElement>(
        '[data-add], [data-increase], [data-modal-add]',
    );

    if (addButton) {
        const productId = Number(
            addButton.dataset.add ??
                addButton.dataset.increase ??
                addButton.dataset.modalAdd,
        );

        const product = products.find((item) => item.id === productId);

        if (product) {
            cart.addProduct(product);

            renderProducts();
            renderCart();

            if (addButton.hasAttribute('data-modal-add')) {
                openProductDetails(productId);
            }
        }

        return;
    }

    const decreaseButton = event.target.closest<HTMLButtonElement>(
        '[data-decrease]',
    );

    if (decreaseButton) {
        cart.removeProduct(Number(decreaseButton.dataset.decrease));

        renderProducts();
        renderCart();
        return;
    }

    const removeButton = event.target.closest<HTMLButtonElement>(
        '[data-remove-item]',
    );

    if (removeButton) {
        cart.removeItem(Number(removeButton.dataset.removeItem));

        renderProducts();
        renderCart();
    }
});

productModal?.addEventListener('click', (event: MouseEvent) => {
    if (event.target === productModal) {
        productModal.close();
    }
});

renderProducts();
renderCart();
showPage('about');