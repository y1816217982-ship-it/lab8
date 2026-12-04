

const heading = document.querySelector("#pageTitle");
heading.textContent = "Campus Cafe - Food and Drinks";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");


// Hide or show the welcome note
noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", !isHidden);
});



// Switch between light and dark mode
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";


  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});



// PART C: Menu cards

// Return a label based on the price
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}


// Create a card for each item
function cardHTML(item) {

      const isSaved = item.saved === true;
  return `<div class="col-12 md:col-6 lg:col-4">
    <div class="card h-100">
     
    <div class="card-body">
        
      <h3 class="card-title">${item.title}</h3>
        <p>${item.category} · ${priceLabel(item.price)}</p>
       <button type="button" class="btn-solid theme-primary save-btn ${isSaved ? "is-saved" : ""}"
  data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
      
         </div>
    </div>
  </div>`;
}


const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");


const savedCount = document.querySelector("#savedCount");
let saved = 0;

// Save or unsave a menu item
tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");
  if (!btn) return;


  const isSaved = btn.classList.toggle("is-saved");
  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);

    for (const item of items) {
    if (`${item.id}` === btn.getAttribute("data-id")) {
      item.saved = isSaved;
    }
  }


  saved = isSaved ? saved + 1 : saved - 1;
  savedCount.textContent = saved;
});

// PART D: Filter and search

const searchBox = document.querySelector("#searchBox");
const filterButtons = document.querySelectorAll(".filter-btn");
const count = document.querySelector("#count");

let activeCategory = "All";
let query = "";

// Display matching items
function update() {
  const shown = items.filter(item =>
    (activeCategory === "All" || item.category === activeCategory)
    && item.title.toLowerCase().includes(query));

  tourList.innerHTML = shown.map(cardHTML).join("");
  count.textContent = `Showing ${shown.length} of ${items.length} items`;

  if (shown.length === 0) {
    tourList.innerHTML = "<p>No items match your search.</p>";
  }
}


// Category buttons
for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    activeCategory = btn.getAttribute("data-category");

    for (const button of filterButtons) {
      button.classList.remove("is-active");
      button.setAttribute("aria-pressed", false);
    }

    btn.classList.add("is-active");
    btn.setAttribute("aria-pressed", true);
    update();
  });
}

// Search by item title
searchBox.addEventListener("input", event => {
  query = event.target.value.toLowerCase();
  update();
});

update();