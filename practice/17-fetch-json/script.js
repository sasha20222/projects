let statusEl = document.getElementById("status");
let loadButton = document.getElementById("load");
let listEl = document.getElementById("list");

async function loadHeroes() {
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
