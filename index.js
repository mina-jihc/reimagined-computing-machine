const input = document.querySelector(".input");
const container = document.querySelector(".cards");
const btn = document.querySelector(".search");
const URL = "./data.json";

const themeSelector = document.querySelector("#themeSelector");
themeSelector.addEventListener("change", (event) => {
  if (event.target.value === "dark") {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "black"; 
  } else {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
  }
});

async function addNewCountries() {
  container.innerHTML = "";

  const promise = await fetch(URL);
  const data = await promise.json();

  const searchText = input.value.trim().toLowerCase();

  const filtered = data.filter((country) => {
    return country.name.toLowerCase().includes(searchText);
  });

  filtered.forEach((country) => {
    const card = document.createElement("div");

    card.innerHTML = ` 
      <div class="card1">
        <img src="${country.flags.png}" alt="" style="width: 300px" />
        <h3 style="margin-left:15px;">${country.name}</h3>
        <p style="margin-left:15px;">Population: ${country.population}</p>
        <p style="margin-left:15px;">Region: ${country.region}</p>
        <p style="margin-left:15px;">Capital: ${country.capital}</p>
      </div>`;

    container.appendChild(card);
  });

  if (filtered.length === 0) {
    container.innerHTML = "No countries found";
  }
}

btn.addEventListener("click", addNewCountries);