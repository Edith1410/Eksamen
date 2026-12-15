
const CHECKOUT_CART_KEY = "fragma-cart";
const GIFT_WRAPPING_PRICE = 29;
const LAST_ORDER_KEY = "fragma-last-order";

let giftWrapping = false;

// HENT KURVEN
function getCheckoutCart() {
  try {
    return JSON.parse(localStorage.getItem(CHECKOUT_CART_KEY)) || [];
  } catch (error) {
    console.error("Could not read cart:", error);
    return [];
  }
}

// VIS PRODUKTERNE
function displayCheckoutCart() {
  const cart = getCheckoutCart();
  const cartItems = document.querySelector("#cart-items");

  if (!cartItems) return;

  console.log("Produkter i checkout:", cart);

  const totalItems = cart.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  const headerCount = document.querySelector("#header-cart-count");

  if (headerCount) {
    headerCount.textContent = totalItems;
  }

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your bag is empty.</p>";
  } else {
    cartItems.innerHTML = cart.map((item) => `
      <article class="checkout-product">
        <img
          src="../img/produkter/${item.image}"
          alt="${item.name}"
        />

        <div class="checkout-product-info">
          <h3>${item.name}</h3>
          <p>${Number(item.price).toLocaleString("da-DK")} kr.</p>
          <p>Quantity: ${item.quantity}</p>
          <p>
            Total:
            ${(Number(item.price) * Number(item.quantity)).toLocaleString("da-DK")} kr.
          </p>
        </div>
      </article>
    `).join("");
  }

  updateCheckoutTotal();
}

// BEREGN PRISER
function updateCheckoutTotal() {
  const cart = getCheckoutCart();

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  const giftPrice = giftWrapping ? GIFT_WRAPPING_PRICE : 0;
  const total = subtotal + giftPrice;

  document.querySelector("#cart-total-top").textContent =
    `${subtotal.toLocaleString("da-DK")} DKK`;

  document.querySelector("#subtotal").textContent =
    `${subtotal.toLocaleString("da-DK")} DKK`;

  document.querySelector("#total").textContent =
    `${total.toLocaleString("da-DK")} DKK`;

  const giftButton = document.querySelector("#gift-wrapping");

  if (giftButton) {
    giftButton.textContent = giftWrapping ? "REMOVE" : "ADD";
    giftButton.classList.toggle("active", giftWrapping);
  }
}

// GAVEINDPAKNING
const giftButton = document.querySelector("#gift-wrapping");

if (giftButton) {
  giftButton.addEventListener("click", () => {
    giftWrapping = !giftWrapping;
    updateCheckoutTotal();
  });
}

// OPDATER VED ÆNDRINGER I EN ANDEN FANE
window.addEventListener("storage", displayCheckoutCart);

// START
displayCheckoutCart();


// GEM ORDREN OG SEND VIDERE TIL TAKKESIDEN
function completeOrder() {
  const cart = getCheckoutCart();

  if (cart.length === 0) {
    alert("Your bag is empty.");
    return;
  }

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  const giftPrice = giftWrapping ? GIFT_WRAPPING_PRICE : 0;
  const total = subtotal + giftPrice;

  // Opret ordre
  const order = {
    orderNumber:
      "#" + Math.random().toString(36).substring(2, 8).toUpperCase(),

    items: cart,
    subtotal: subtotal,
    giftWrapping: giftWrapping,
    giftPrice: giftPrice,
    delivery: 0,
    total: total
  };

  // Gem ordren i localStorage
  localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));

  // Send kunden videre til thankyou.html
  window.location.href = "thankyou.html";
}


// PAY NOW-KNAP
const payNowButton = document.querySelector(".pay-button");

if (payNowButton) {
  payNowButton.addEventListener("click", completeOrder);
}


// APPLE PAY-KNAP
const applePayButton = document.querySelector(".apple-pay");

if (applePayButton) {
  applePayButton.addEventListener("click", completeOrder);
}
