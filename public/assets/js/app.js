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
        .map((product, index) => `
                <article class="product-card">
                    <div
                        class="product-image"
                        style="background-image: linear-gradient(rgba(0,0,0,0.02), rgba(0,0,0,0.02)), url('${product.image}')"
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

                        <div class="product-bottom">
                            <span class="product-price">${formatMoney(product.price)}</span>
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
            `)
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
                <button class="button button-dark" data-page="shop" type="button">
                    Explore products
                </button>
            </div>
        `;
        return;
    }
    const cartItems = items
        .map((item) => `
                <article class="cart-item">
                    <div class="cart-item-info">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                    </div>

                    <span class="cart-item-price">${formatMoney(item.price)}</span>

                    <button
                        class="remove-button"
                        data-remove="${item.id}"
                        type="button"
                        aria-label="Remove ${item.name} from cart"
                    >
                        Remove
                    </button>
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

            <button class="button button-dark" data-page="shop" type="button">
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
    const addButton = event.target.closest('[data-add]');
    if (addButton) {
        const productId = Number(addButton.dataset.add);
        const product = products.find((item) => item.id === productId);
        if (product) {
            cart.addProduct(product);
            renderCart();
        }
        return;
    }
    const removeButton = event.target.closest('[data-remove]');
    if (removeButton) {
        const productId = Number(removeButton.dataset.remove);
        cart.removeProduct(productId);
        renderCart();
    }
});
renderProducts();
renderCart();
showPage('about');
//# sourceMappingURL=app.js.map