let statusEl = document.getElementById("status");
let loadButton = document.getElementById("load");
let strongButton = document.getElementById("strong");
let listEl = document.getElementById("list");

async function loadHeroes() {
  localStorage.setItem("heroFilter", "all");
  let response = await fetch("heroes.json");
  if (!response.ok) {
    statusEl.textContent = "Помилка завантаження!";
    return;
  }

  let heroes = await response.json();
  listEl.innerHTML = "";

  for (let i = 0; i < heroes.length; i++) {
    let hero = heroes[i];
    let heroEl = document.createElement("p");
    heroEl.textContent = `${hero.name} — сила: ${hero.power}`;
    listEl.append(heroEl);
  }

  statusEl.textContent = `Знайдено героїв: ${heroes.length}`;
}

loadButton.addEventListener("click", loadHeroes);

async function loadStrong() {
  localStorage.setItem("heroFilter", "strong");
  let response = await fetch("heroes.json");
  if (!response.ok) {
    statusEl.textContent = "Помилка завантаження!";
    return;
  }

  let heroes = await response.json();
  listEl.innerHTML = "";
  let count = 0;

  for (let i = 0; i < heroes.length; i++) {
    if (heroes[i].power >= 70) {
      let heroEl = document.createElement("p");
      heroEl.textContent = `${heroes[i].name} — сила: ${heroes[i].power}`;
      listEl.append(heroEl);
      count += 1;
    }
  }

  statusEl.textContent = `Знайдено сильних героїв: ${count}`;
}

strongButton.addEventListener("click", loadStrong);

let saved = localStorage.getItem("heroFilter");
if (saved === "strong") {
  loadStrong();
} else if (saved === "all") {
  loadHeroes();
}
