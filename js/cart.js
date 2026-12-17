const CART_KEY = "fragma-cart";

// Hent kurven fra localStorage
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

// Gem kurven i localStorage
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCart();
}

// Læg et produkt i kurven
function addToCart(product) {
  const cart = getCart();

  const existingProduct = cart.find((item) => String(item.id) === String(product.id));

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.product_name,
      price: Number(product.price),
      image: product.image_url,
      quantity: 1,
    });
  }

  saveCart(cart);
  openCart();
}

// Fjern et produkt
function removeFromCart(id) {
  const cart = getCart().filter((item) => String(item.id) !== String(id));

  saveCart(cart);
}

// Ændr antal
function changeQuantity(id, amount) {
  const cart = getCart();

  const product = cart.find((item) => String(item.id) === String(id));

  if (!product) return;

  product.quantity += amount;

  if (product.quantity <= 0) {
    removeFromCart(id);
  } else {
    saveCart(cart);
  }
}

// Beregn samlet antal varer
function getTotalItems() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

// Beregn samlet pris
function getTotalPrice() {
  return getCart().reduce((total, item) => total + item.price * item.quantity, 0);
}

// Opret kurvens HTML
function createCart() {
  if (document.querySelector("#cart-drawer")) return;

  document.body.insertAdjacentHTML(
    "beforeend",
    `
    <div class="cart-overlay" id="cart-overlay"></div>

    <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping cart">
      <div class="cart-header">
        <h2>YOUR BAG (<span id="cart-total-items">0</span>)</h2>
        <button id="close-cart" aria-label="Close cart">✕</button>
      </div>

      <div class="cart-products" id="cart-products"></div>

      <div class="cart-footer">
        <div class="cart-subtotal">
          <span>SUBTOTAL</span>
          <strong id="cart-subtotal">0 kr.</strong>
        </div>

        <p>Shipping and taxes calculated at checkout.</p>

        <button id="checkout-button">CONTINUE</button>
      </div>
    </aside>
  `,
  );

  document.querySelector("#close-cart").addEventListener("click", closeCart);
  document.querySelector("#cart-overlay").addEventListener("click", closeCart);

  // SEND KUNDEN TIL CHECKOUT
  document.querySelector("#checkout-button").addEventListener("click", () => {
    window.location.href = "../html/checkout.html";
  });

  updateCart();
}

// Åbn kurven
function openCart() {
  document.querySelector("#cart-drawer")?.classList.add("open");
  document.querySelector("#cart-overlay")?.classList.add("open");
}

// Luk kurven
function closeCart() {
  document.querySelector("#cart-drawer")?.classList.remove("open");
  document.querySelector("#cart-overlay")?.classList.remove("open");
}

// Opdater kurvens indhold
function updateCart() {
  const cart = getCart();
  const productsContainer = document.querySelector("#cart-products");
  const totalItems = getTotalItems();

  // Opdater antal ved alle kurveikoner
  document.querySelectorAll("#header-cart-count, #cart-count").forEach((element) => {
    element.textContent = totalItems;
  });

  const totalItemsElement = document.querySelector("#cart-total-items");

  if (totalItemsElement) {
    totalItemsElement.textContent = totalItems;
  }

  if (!productsContainer) return;

  if (cart.length === 0) {
    productsContainer.innerHTML = "<p class='empty-cart'>Your bag is empty.</p>";
  } else {
    productsContainer.innerHTML = cart
      .map(
        (item) => `
      <article class="cart-item">
        <img src="../img/produkter/${item.image}" alt="${item.name}">

        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p>${item.price} kr.</p>

          <div class="quantity-controls">
            <button data-action="minus" data-id="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button data-action="plus" data-id="${item.id}">+</button>
          </div>

          <button class="remove-item" data-action="remove" data-id="${item.id}">
            REMOVE
          </button>
        </div>
      </article>
    `,
      )
      .join("");
  }

  const subtotal = document.querySelector("#cart-subtotal");

  if (subtotal) {
    subtotal.textContent = `${getTotalPrice()} kr.`;
  }
}

// Håndter knapper i kurven
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "plus") changeQuantity(id, 1);
  if (action === "minus") changeQuantity(id, -1);
  if (action === "remove") removeFromCart(id);
});

// Gør kurveikonet klikbart
document.addEventListener("click", (event) => {
  if (event.target.closest("#header-cart-toggle, #kurvimg")) {
    openCart();
  }
});

// Opret kurven, når siden er indlæst
createCart();

// Opdater hvis localStorage ændres i en anden fane
window.addEventListener("storage", updateCart);
