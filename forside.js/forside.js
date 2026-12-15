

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
