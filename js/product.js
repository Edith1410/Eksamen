const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const endpoint = `https://otucxuzxqwpgtuqcfuwu.supabase.co/rest/v1/Smykker` + `?select=*` + `&id=eq.${encodeURIComponent(id ?? "")}`;

const options = {
  headers: {
    apikey: "sb_publishable_Q3IigioJZ16-_z7oky92cw_bA0qPTyS",
  },
};

async function getProduct() {
  const productContainer = document.querySelector("#produkt");
  if (!productContainer) return;

  if (!id) {
    productContainer.innerHTML = "<p>Product not found</p>";
    return;
  }

  const response = await fetch(endpoint, options);
  const products = await response.json();
  const product = products[0];

  if (!product) {
    productContainer.innerHTML = "<p>Product not found</p>";
    return;
  }

  productContainer.innerHTML = `
    <article class="product-details">
      <img
        src="/img/produkter/${product.image_url}"
        alt="${product.product_name}"
      />
      <h1>${product.product_name}</h1>
     <p>${product.material}</p>
      <p>${product.price} kr.</p>
      <a> PRODUCT </a>
        <p>${product.product} kr.</p>
    </article>
  `;
}

getProduct();

const backButton = document.querySelector("#tilbageknap");
if (backButton) {
  backButton.addEventListener("click", () => window.history.back());
}
