// darkmode

let toggle = document.getElementById("toggle");
let logo = document.getElementById("logo");

toggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    logo.src = "assets/images/white-logo.svg";
  } else {
    logo.src = "assets/images/logo.svg";
  }
});

// ui
let buttonFilter = document.querySelectorAll(".filter-button");
let filter = "all";
let data = [];

function getData() {
  fetch("data.json")
    .then((response) => response.json())
    .then((result) => {
      data = result;
      updateUi(data, filter);
    })
    .catch((error) => {
      console.log("error: " + error);
    });
}

function updateUi() {
  let filteredData = filterData(data, filter);
  let cards = "";
  const container = document.querySelector(".container");
  filteredData.forEach((extension) => (cards += showCards(extension)));
  container.innerHTML = cards;
  addRemoveEventListeners();
}

buttonFilter.forEach((btn) => {
  btn.addEventListener("click", function () {
    buttonFilter.forEach((btn) => btn.classList.remove("active"));

    this.classList.add("active");

    let filterType = this.innerHTML.toLowerCase();
    filter = filterType;
    updateUi();
  });
});

function filterData(data, filter) {
  if (filter === "active") {
    return data.filter((extension) => extension.isActive);
  } else if (filter === "inactive") {
    return data.filter((extension) => !extension.isActive);
  } else {
    return data;
  }
}

function showCards(extension) {
  return `
  <div class="card">
      <div class="card-content">
          <img src="${extension.logo}" alt="${extension.name}" class="card-logo">
          <div class="card-content-text">
              <h3 class="card-title">${extension.name}</h3>
              <p class="card-description">${extension.description}</p>
          </div>
      </div>

      <div class="card-btn">
          <button class="card-remove">Remove</button>
          <label class="card-switch">
              <input type="checkbox" ${extension.isActive ? "checked" : ""}>
              <span class="slider round"></span>
          </label>
      </div>
  </div>`;
}

// remove

function addRemoveEventListeners() {
  let removeButtons = document.querySelectorAll(".card-remove");
  removeButtons.forEach((button) => {
    button.addEventListener("click", hide);
  });
}

function hide(e) {
  e.target.closest(".card").style.display = "none";
}

getData();
