import { products } from './data/products.js';
import { Cart } from './services/cart.js';
const cart = new Cart();
const productList = document.querySelector('#product-list');
const cartContent = document.querySelector('#cart-content');
const cartCount = document.querySelector('#cart-count');
const formatMoney = (amount) => new Intl.NumberFormat('en-PL', {
    style: 'currency',
    currency: 'PLN',
}).format(amount);
function showPage(pageName) {
    document.querySelectorAll('.page').forEach((page) => {
        page.classList.toggle('hidden', page.id !== `${pageName}-page`);
    });
    document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.toggle('active', link.dataset.page === pageName);
    });
    if (pageName === 'cart') {
        renderCart();
    }
}
function renderProducts() {
    if (!productList) {
        return;
    }
    productList.innerHTML = products
        .map((product, index) => {
        const quantity = cart.getProductQuantity(product.id);
        return `
                <article class="product-card">
                    <div
                        class="product-image"
                        style="background-image: url('${product.image}')"
                        role="img"
                        aria-label="${product.name}"
                    >
                        <span>0${index + 1}</span>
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

                            <button
                                class="button button-dark add-to-cart"
                                data-add="${product.id}"
                                type="button"
                            >
                                Add to cart
                            </button>
                        </div>
                    </div>
                </article>
            `;
    })
        .join('');
}
function renderCart() {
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
        .map(({ product, quantity }) => `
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
            `)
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
document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }
    const pageLink = event.target.closest('[data-page]');
    if (pageLink) {
        event.preventDefault();
        showPage(pageLink.dataset.page ?? 'about');
        return;
    }
    const addButton = event.target.closest('[data-add], [data-increase]');
    if (addButton) {
        const productId = Number(addButton.dataset.add ?? addButton.dataset.increase);
        const product = products.find((item) => item.id === productId);
        if (product) {
            cart.addProduct(product);
            renderProducts();
            renderCart();
        }
        return;
    }
    const decreaseButton = event.target.closest('[data-decrease]');
    if (decreaseButton) {
        cart.removeProduct(Number(decreaseButton.dataset.decrease));
        renderProducts();
        renderCart();
        return;
    }
    const removeButton = event.target.closest('[data-remove-item]');
    if (removeButton) {
        cart.removeItem(Number(removeButton.dataset.removeItem));
        renderProducts();
        renderCart();
    }
});
renderProducts();
renderCart();
showPage('about');
//# sourceMappingURL=app.js.map