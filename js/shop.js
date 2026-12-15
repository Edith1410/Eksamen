const endpoint = "https://otucxuzxqwpgtuqcfuwu.supabase.co/rest/v1/Smykker?select=*";

const options = {
  headers: {
    apikey: "sb_publishable_Q3IigioJZ16-_z7oky92cw_bA0qPTyS",
  },
};

// Elements
const filterButton = document.getElementById("filterButton");
const filterDropdown = document.getElementById("filterDropdown");
const filterArrow = document.getElementById("filterArrow");

const filterOptions = document.querySelectorAll(".filter-option");
const productsContainer = document.querySelector(".products");

// Open and close filter
filterButton.addEventListener("click", () => {
  filterDropdown.classList.toggle("open");

  const isOpen = filterDropdown.classList.contains("open");

  filterButton.setAttribute("aria-expanded", isOpen);
  filterArrow.textContent = isOpen ? "−" : "+";
});

// Load and display products
async function getProducts(selectedType = "all") {
  if (!productsContainer) return;

  try {
    // Build URL
    let filteredEndpoint = endpoint;

    if (selectedType !== "all") {
      filteredEndpoint += `&type=eq.${encodeURIComponent(selectedType.toUpperCase())}`;
    }

    // Fetch from Supabase
    const response = await fetch(filteredEndpoint, options);

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const products = await response.json();

    // Display products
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
  } catch (error) {
    console.error("Error loading products:", error);
  }
}

// Select category
filterOptions.forEach((option) => {
  option.addEventListener("click", async () => {
    const selectedType = option.dataset.category;
    console.log("Selected category:", selectedType);

    // Highlight selected category
    filterOptions.forEach((item) => {
      item.classList.remove("active");
    });

    option.classList.add("active");

    // Load filtered products
    await getProducts(selectedType);

    // Close dropdown
    filterDropdown.classList.remove("open");

    filterButton.setAttribute("aria-expanded", "false");
    filterArrow.textContent = "+";
  });
});

// Load all products when page opens
getProducts();
