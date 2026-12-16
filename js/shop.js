const endpoint = "https://otucxuzxqwpgtuqcfuwu.supabase.co/rest/v1/Smykker?select=*";

const options = {
  headers: {
    apikey: "sb_publishable_Q3IigioJZ16-_z7oky92cw_bA0qPTyS",
  },
};

// ELEMENTER
const filterButton = document.getElementById("filterButton");
const filterDropdown = document.getElementById("filterDropdown");
const filterArrow = document.getElementById("filterArrow");

const filterOptions = document.querySelectorAll(".filter-option");
const productsContainer = document.querySelector(".products");

// ÅBN OG LUK FILTER
if (filterButton && filterDropdown && filterArrow) {
  filterButton.addEventListener("click", () => {
    filterDropdown.classList.toggle("open");

    const isOpen = filterDropdown.classList.contains("open");

    filterButton.setAttribute("aria-expanded", isOpen);
    filterArrow.textContent = isOpen ? "−" : "+";
  });
}

// HENT OG VIS PRODUKTER
async function getProducts(selectedType = "all") {
  if (!productsContainer) return;

  try {
    let filteredEndpoint = endpoint;

    // FILTRERING EFTER PRODUKTTYPE
    if (selectedType !== "all") {
      filteredEndpoint += `&type=eq.${encodeURIComponent(selectedType.toUpperCase())}`;
    }

    const response = await fetch(filteredEndpoint, options);

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const products = await response.json();

    // VIS PRODUKTER
    productsContainer.innerHTML = products
      .map(
        (product) => `
          <a href="product.html?id=${encodeURIComponent(product.id)}">
            <article class="product-card">
              <img
                src="../img/produkter/${product.image_url}"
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
  } catch (error) {
    console.error("Error loading products:", error);
    productsContainer.innerHTML = "<p>Could not load products.</p>";
  }
}

// VÆLG FILTERKATEGORI
filterOptions.forEach((option) => {
  option.addEventListener("click", async () => {
    const selectedType = option.dataset.category;

    filterOptions.forEach((item) => {
      item.classList.remove("active");
    });

    option.classList.add("active");

    await getProducts(selectedType);

    if (filterDropdown) {
      filterDropdown.classList.remove("open");
    }

    if (filterButton) {
      filterButton.setAttribute("aria-expanded", "false");
    }

    if (filterArrow) {
      filterArrow.textContent = "+";
    }
  });
});

// HENT PRODUKTER EFTER KATEGORI, HVIS DEN ER VALGT FRA FORSIDEN
const requestedType = new URLSearchParams(window.location.search).get("type") || "all";
getProducts(requestedType);
