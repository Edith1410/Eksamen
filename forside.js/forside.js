// MENU

const dialog = document.querySelector("#menu-dialog");
const openBtn = document.querySelector(".menu-button");
const closeBtn = document.querySelector(".close-button");

// Åbn burgermenu
openBtn.addEventListener("click", () => {
  dialog.showModal();
});

// Luk burgermenu
closeBtn.addEventListener("click", () => {
  dialog.close();
});

// Mobilvisning
const mobileView = window.matchMedia("(max-width: 767px)");

// Find alle undermenuer
const menuToggles = document.querySelectorAll(".shop-toggle");

menuToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    if (!mobileView.matches) return;

    const submenu = document.getElementById(toggle.getAttribute("aria-controls"));

    const isOpen = toggle.getAttribute("aria-expanded") === "true";

    toggle.setAttribute("aria-expanded", !isOpen);
    toggle.classList.toggle("active", !isOpen);
    submenu.classList.toggle("open", !isOpen);
  });
});

// Luk menuen når man klikker på et link
dialog.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    dialog.close();
  });
});

// PRODUKTER
const endpoint = "https://otucxuzxqwpgtuqcfuwu.supabase.co/rest/v1/Smykker?select=";

const catlisteContainer = document.querySelector("#catlisteContainer");

const options = {
  headers: {
    apikey: "sb_publishable_Q3IigioJZ16-_z7oky92cw_bA0qPTyS",
  },
};

fetch(endpoint).then((res) => res.json().then(visData));

function visData(json) {
  console.log(json);
  json.forEach((element) => {
    catlisteContainer.innerHTML += `<a href=produktliste.html?cat=${encodeURI(element.category)}> ${element.category} </a>`;
  });
}
