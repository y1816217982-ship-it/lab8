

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



// PART C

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
  return `<div class="col-12 md:col-6 lg:col-4">
    <div class="card h-100">
     
    <div class="card-body">
        
      <h3 class="card-title">${item.title}</h3>
        <p>${item.category} · ${priceLabel(item.price)}</p>
        <button type="button" class="btn-solid theme-primary save-btn"
          data-id="${item.id}" aria-pressed="false">Save</button>
      
         </div>
    </div>
  </div>`;
}


const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");