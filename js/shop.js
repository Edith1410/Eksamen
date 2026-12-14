const endpoint = "https://otucxuzxqwpgtuqcfuwu.supabase.co/rest/v1/Smykker?select=*";

const options = {
  headers: {
    apikey: "sb_publishable_Q3IigioJZ16-_z7oky92cw_bA0qPTyS",
  },
};

const productsContainer = document.querySelector(".products");

async function getProducts() {
  if (!productsContainer) return;

  const response = await fetch(endpoint, options);
  const products = await response.json();

  productsContainer.innerHTML = products
    .map(
      (product) => `
      <a href="product.html?id=${product.id}">
        <article class="product-card">
          <img
            src="/img/produkter/${product.image_url}"
            alt="${product.product_name}"
          />
          <div class="product-info">
            <h2>${product.product_name}</h2>
            <p>${product.price} kr.</p>
          </div>
        </article>
      </a>
      `,
    )
    .join("");
}

getProducts();
