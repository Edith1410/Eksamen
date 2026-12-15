
const savedOrder = localStorage.getItem("fragma-last-order");
const orderSummary = document.querySelector("#order-summary");

if (savedOrder && orderSummary) {
  const order = JSON.parse(savedOrder);

  orderSummary.innerHTML = `
    <p>ORDER NUMBER: ${order.orderNumber}</p>

    <div class="order-products">
      ${order.items.map((item) => `
        <article class="order-product">
          <img
            src="../img/produkter/${item.image}"
            alt="${item.name}"
          />

          <div class="order-product-info">
            <h3>${item.name}</h3>
            <p>Quantity: ${item.quantity}</p>
            <p>Price: ${Number(item.price).toLocaleString("da-DK")} DKK</p>
            <p>
              Total:
              ${(Number(item.price) * Number(item.quantity))
                .toLocaleString("da-DK")} DKK
            </p>
          </div>
        </article>
      `).join("")}
    </div>

    <div class="order-total">
      <p>SUBTOTAL: ${order.subtotal.toLocaleString("da-DK")} DKK</p>

      ${order.giftWrapping ? `
        <p>GIFT WRAPPING: ${order.giftPrice.toLocaleString("da-DK")} DKK</p>
      ` : ""}

      <p>DELIVERY: FREE</p>

      <h3>TOTAL: ${order.total.toLocaleString("da-DK")} DKK</h3>
    </div>
  `;
}
