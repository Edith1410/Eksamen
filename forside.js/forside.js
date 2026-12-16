// KATEGORIER
const categoriesEndpoint = `https://otucxuzxqwpgtuqcfuwu.supabase.co/rest/v1/Smykker?select=*`;

const categoriesOptions = {
  headers: {
    apikey: "sb_publishable_Q3IigioJZ16-_z7oky92cw_bA0qPTyS",
  },
};

const catListeContainer = document.querySelector("#catListeContainer");

if (catListeContainer) {
  fetch(categoriesEndpoint, categoriesOptions)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Supabase request failed: ${response.status}`);
      }
      return response.json();
    })
    .then(visData)
    .catch((error) => console.error("Could not load categories:", error));
}

function visData(products) {
  const categories = new Map();

  products.forEach((product) => {
    if (!product.type) return;

    const category = categories.get(product.type);
    if (!category || (!category.image_url && product.image_url)) {
      categories.set(product.type, product);
    }
  });

  categories.forEach((product, type) => {
    const link = document.createElement("a");
    link.className = "category-card";
    link.href = `html/shop.html?type=${encodeURIComponent(type)}`;

    if (product.image_url) {
      const image = document.createElement("img");
      image.src = `../img/produkter/${product.image_url}`;
      image.alt = "";
      link.append(image);
    }

    const label = document.createElement("span");
    label.textContent = type;
    link.append(label);
    catListeContainer.append(link);
  });
}
