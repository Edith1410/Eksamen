const dialog = document.querySelector("#menu-dialog");
const openBtn = document.querySelector(".menu-button");
const closeBtn = document.querySelector(".close-button");

openBtn.addEventListener("click", () => dialog.showModal());
closeBtn.addEventListener("click", () => dialog.close());

dialog.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => dialog.close()));
