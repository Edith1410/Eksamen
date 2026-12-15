
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const endpoint =
  `https://otucxuzxqwpgtuqcfuwu.supabase.co/rest/v1/Smykker` +
  `?select=*&id=eq.${encodeURIComponent(id ?? "")}`;

const options = {
  headers: {
    apikey: "sb_publishable_Q3IigioJZ16-_z7oky92cw_bA0qPTyS",
  },
};


// HENT PRODUKT FRA SUPABASE

async function getProduct() {
  const productContainer = document.querySelector("#produkt");
  if (!productContainer) return;

  if (!id) {
    productContainer.innerHTML = "<p>Product not found</p>";
    return;
  }

  try {
    const response = await fetch(endpoint, options);

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const products = await response.json();
    const product = products[0];

    if (!product) {
      productContainer.innerHTML = "<p>Product not found</p>";
      return;
    }

    console.log("Produkt:", product);
    console.log("Billedsti:", `../img/produkter/${product.image_url}`);


    // VIS PRODUKTET

    productContainer.innerHTML = `
      <article class="product-details">

        <img
          src="../img/produkter/${product.image_url}"
          alt="${product.product_name}"
        />

        <div class="product-info">

          <h1>${product.product_name}</h1>
          <p>${product.material}</p>
          <p>${product.price} kr.</p>

          <div class="size-selection">
            <p class="size-title">SIZE</p>

            <div class="size-buttons">
              <button type="button" class="size-button">SMALL</button>
              <button type="button" class="size-button">MEDIUM</button>
              <button type="button" class="size-button">LARGE</button>
            </div>
          </div>

          <button id="add-to-cart">ADD TO CART</button>

          <div class="product-accordions">

            <!-- PRODUCT DESCRIPTION -->

            <details class="product-accordion">
              <summary>PRODUCT</summary>

              <div class="accordion-content">
                <p>${product.product || "No product description available."}</p>
              </div>
            </details>


            <!-- PRODUCT DETAILS -->

            <details class="product-accordion">
              <summary>DETAILS</summary>

              <div class="accordion-content">

                <h3>Material</h3>
                <p>${product.material || "Not specified"}</p>

                <h3>Size</h3>
                <p>${product.size ?? "Not specified"}</p>

              </div>
            </details>


            <!-- CARE GUIDE -->

            <details class="product-accordion">
              <summary>CARE GUIDE</summary>

              <div class="accordion-content">
                <p>${product["Care guide"] || "No care guide available."}</p>
              </div>
            </details>

          </div>
        </div>
      </article>
    `;


    // VÆLG STØRRELSE

    const sizeButtons = document.querySelectorAll(".size-button");

    sizeButtons.forEach((button) => {
      button.addEventListener("click", () => {

        sizeButtons.forEach((btn) => {
          btn.classList.remove("active");
        });

        button.classList.add("active");

      });
    });


    // ADD TO CART

    document.querySelector("#add-to-cart").addEventListener("click", () => {
      addToCart(product);
    });

  } catch (error) {
    console.error("Could not fetch product:", error);

    productContainer.innerHTML =
      "<p>Something went wrong. Please try again.</p>";
  }
}

getProduct();


// TILBAGEKNAP

const backButton = document.querySelector("#tilbageknap");

if (backButton) {
  backButton.addEventListener("click", () => {
    window.history.back();
  });
}


// YOU MAY ALSO LIKE - HENT PRODUKTER FRA SUPABASE

async function getRelatedProducts() {
  const relatedContainer = document.querySelector("#related-products");

  if (!relatedContainer) return;

  const relatedEndpoint =
    "https://otucxuzxqwpgtuqcfuwu.supabase.co/rest/v1/Smykker" +
    `?select=*&id=neq.${encodeURIComponent(id ?? "")}&order=id.asc&limit=12`;

  try {
    const response = await fetch(relatedEndpoint, options);

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const products = await response.json();

    if (!products.length) {
      relatedContainer.innerHTML = "<p>No related products found.</p>";
      return;
    }

    relatedContainer.innerHTML = products
      .map(
        (product) => `
          <a class="related-card" href="product.html?id=${encodeURIComponent(product.id)}">

            <img
              src="../img/produkter/${product.image_url}"
              alt="${product.product_name}"
            />

            <h3>${product.product_name}</h3>
            <p>${product.price} kr.</p>

          </a>
        `
      )
      .join("");

  } catch (error) {
    console.error("Could not load related products:", error);

    relatedContainer.innerHTML = "<p>Could not load products.</p>";
  }
}


// KARRUSELENS PILER

const relatedContainer = document.querySelector("#related-products");
const prevButton = document.querySelector("#carousel-prev");
const nextButton = document.querySelector("#carousel-next");

if (relatedContainer && prevButton && nextButton) {

  nextButton.addEventListener("click", () => {
    relatedContainer.scrollBy({
      left: relatedContainer.clientWidth * 0.8,
      behavior: "smooth",
    });
  });

  prevButton.addEventListener("click", () => {
    relatedContainer.scrollBy({
      left: -relatedContainer.clientWidth * 0.8,
      behavior: "smooth",
    });
  });

}


// HENT RELATEREDE PRODUKTER

getRelatedProducts();
