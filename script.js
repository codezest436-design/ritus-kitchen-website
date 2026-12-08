
// ===========================================
// RITU'S KITCHEN - WEBSITE JAVASCRIPT
// ===========================================

const OWNLY_LINK = "https://ownly.food/app/brand/BR494037";
const WHATSAPP_NUMBER = "919147365300";

// Menu photos are illustrative food images.
// They are not claimed to be photographs of the shop's actual dishes.

const foodImages = {
  Momos: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=700&q=80",
  Burgers: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
  Snacks: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80",
  "Egg Kulfi": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",
  Fish: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80",
  Sandwiches: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",
  Mocktails: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd47?auto=format&fit=crop&w=700&q=80",
  Drinks: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=80",
  Combos: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"
};

// Each entry: name, category, price, description, tag
const menuData = [
  // MOMO PLATTERS
  ["Classic Chicken Momo Platter (4 Fry + 4 Steam)", "Momos", 80, "Four fried and four steamed chicken momos.", "Momo Platter"],
  ["Fry Chicken Momo (6) + 250ml Cold Drink", "Combos", 100, "Six fried chicken momos with a 250ml cold drink.", "Combo"],
  ["Steamy Chicken Momo Platter", "Momos", 110, "Four chicken momos and four chicken cheese momos.", "Platter"],
  ["Jhol Chicken Momo (6) + 250ml Cold Drink", "Combos", 130, "Six jhol chicken momos with a 250ml cold drink.", "Combo"],
  ["Crispy Chicken Momo Platter (8)", "Momos", 140, "Fry, cheese fry, kurkure and cheese kurkure momos.", "Crispy"],
  ["Mega Chicken Momo Platter (10)", "Momos", 150, "A ten-piece platter with assorted chicken momos.", "Mega Platter"],

  // BURGER COMBOS
  ["Chicken Cheese Burger + Regular Fries + 250ml Cold Drink", "Combos", 140, "Chicken cheese burger, regular fries and a 250ml cold drink.", "Combo"],
  ["Chicken Cheese Burger + Peri Peri Fries + 250ml Cold Drink", "Combos", 160, "Chicken cheese burger, peri peri fries and a 250ml cold drink.", "Combo"],
  ["Double Chicken Cheese Burger + Regular Fries + 250ml Cold Drink", "Combos", 250, "Double chicken cheese burger, regular fries and a 250ml cold drink.", "Double Burger Combo"],
  ["Double Peri Peri Chicken Extra Cheese Burger + Peri Peri Fries + 250ml Cold Drink", "Combos", 280, "Double peri peri chicken extra cheese burger with peri peri fries and a 250ml cold drink.", "Loaded Combo"],

  // EGG KULFI COMBOS
  ["Egg Kulfi + Regular Fries", "Combos", 100, "Egg kulfi served with regular fries.", "Combo"],
  ["Egg Kulfi + Chicken Momo (4)", "Combos", 100, "Egg kulfi with four chicken momos.", "Combo"],
  ["Egg Kulfi + Chicken Cheese Ball (4)", "Combos", 100, "Egg kulfi with four chicken cheese balls.", "Combo"],
  ["Cheese Egg Kulfi + Cheese Ball (5)", "Combos", 100, "Cheese egg kulfi with five cheese balls.", "Combo"],
  ["Cheese Egg Kulfi + Chicken Cheese Ball (4)", "Combos", 120, "Cheese egg kulfi with four chicken cheese balls.", "Combo"],
  ["Chicken Egg Kulfi + 250ml Cold Drink", "Combos", 100, "Chicken egg kulfi served with a 250ml cold drink.", "Combo"],
  ["Chicken Egg Kulfi + Chicken Cheese Ball (4)", "Combos", 140, "Chicken egg kulfi with four chicken cheese balls.", "Combo"],

  // EGG KULFI
  ["Double Egg Kulfi", "Egg Kulfi", 50, "Double egg kulfi.", "Egg Kulfi"],
  ["Cheese Egg Kulfi", "Egg Kulfi", 60, "Cheese egg kulfi.", "Egg Kulfi"],
  ["Chicken Egg Kulfi", "Egg Kulfi", 80, "Chicken egg kulfi.", "Egg Kulfi"],

  // MOMOS AND SIDES
  ["Cheese Corn Momo (Veg) (6)", "Momos", 70, "Six vegetable cheese corn momos.", "Veg"],
  ["Chicken Momo (8)", "Momos", 70, "Eight chicken momos.", "Popular"],
  ["Chicken Cheese Momo (6)", "Momos", 100, "Six chicken cheese momos.", "Cheese"],
  ["Fried Cheese Corn Momo (Veg) (6)", "Momos", 80, "Six fried vegetable cheese corn momos.", "Fried"],
  ["Fried Chicken Momo (8)", "Momos", 80, "Eight fried chicken momos.", "Fried"],
  ["Fried Chicken Cheese Momo (6)", "Momos", 110, "Six fried chicken cheese momos.", "Fried Cheese"],
  ["Kurkure Cheese Corn Momo (Veg) (6)", "Momos", 100, "Six crunchy kurkure vegetable cheese corn momos.", "Kurkure"],
  ["Kurkure Chicken Momo (6)", "Momos", 100, "Six crunchy kurkure chicken momos.", "Kurkure"],
  ["Kurkure Chicken Cheese Momo (6)", "Momos", 140, "Six crunchy kurkure chicken cheese momos.", "Kurkure"],
  ["Jhol Cheese Corn Momo (Veg) (6)", "Momos", 120, "Six vegetable cheese corn momos served jhol-style.", "Jhol"],
  ["Jhol Chicken Momo (6)", "Momos", 120, "Six chicken momos served jhol-style.", "Jhol"],
  ["Jhol Chicken Cheese Momo (6)", "Momos", 160, "Six chicken cheese momos served jhol-style.", "Jhol"],
  ["Momo Sauce", "Snacks", 20, "Extra momo dipping sauce.", "Extra"],
  ["Chicken Soup", "Snacks", 20, "Chicken soup.", "Soup"],

  // FISH
  ["Fish Finger (2)", "Fish", 70, "Two pieces of fish finger.", "Fish"],
  ["Fish Fry", "Fish", 100, "Fish fry.", "Fish"],

  // BURGERS AND FRIES
  ["French Fries Regular", "Burgers", 50, "Regular French fries.", "Fries"],
  ["French Fries Peri Peri", "Burgers", 70, "Peri peri seasoned French fries.", "Peri Peri"],
  ["Chicken Cheese Burger", "Burgers", 90, "Chicken cheese burger.", "Burger"],
  ["Extra Cheese Chicken Burger", "Burgers", 100, "Chicken burger with extra cheese.", "Extra Cheese"],
  ["Peri Peri Chicken Cheese Burger", "Burgers", 100, "Peri peri chicken cheese burger.", "Peri Peri"],
  ["Peri Peri Chicken Extra Cheese Burger", "Burgers", 110, "Peri peri chicken burger with extra cheese.", "Extra Cheese"],
  ["Double Chicken Cheese Burger", "Burgers", 200, "Double chicken cheese burger.", "Double"],
  ["Double Chicken Extra Cheese Burger", "Burgers", 220, "Double chicken burger with extra cheese.", "Double"],
  ["Double Peri Peri Chicken Extra Cheese Burger", "Burgers", 230, "Double peri peri chicken burger with extra cheese.", "Double"],

  // CHICKEN SNACKS
  ["Cheese Balls (8)", "Snacks", 60, "Eight cheese balls.", "Snack"],
  ["Chicken Popcorn (15)", "Snacks", 70, "Fifteen pieces of chicken popcorn.", "Snack"],
  ["Chicken Cheese Balls (6)", "Snacks", 70, "Six chicken cheese balls.", "Snack"],
  ["Chicken Wings (4)", "Snacks", 80, "Four chicken wings.", "Snack"],
  ["Crispy Chicken (2)", "Snacks", 120, "Two pieces of crispy chicken.", "Crispy"],
  ["Chicken Drumsticks (2)", "Snacks", 150, "Two chicken drumsticks.", "Snack"],
  ["Chicken Bucket (4)", "Snacks", 200, "Four pieces in a chicken bucket.", "Bucket"],

  // SANDWICHES
  ["Veg Sandwich", "Sandwiches", 80, "Vegetable sandwich.", "Veg"],
  ["Veg Cheese Sandwich", "Sandwiches", 110, "Vegetable and cheese sandwich.", "Veg"],
  ["Chicken Sandwich", "Sandwiches", 90, "Chicken sandwich.", "Chicken"],
  ["Chicken Cheese Sandwich", "Sandwiches", 120, "Chicken and cheese sandwich.", "Chicken"],

  // MOCKTAILS AND DRINKS
  ["Mojito", "Mocktails", 60, "Refreshing mojito.", "Mocktail"],
  ["Blue Lagoon", "Mocktails", 60, "Blue Lagoon mocktail.", "Popular"],
  ["Ice Tea", "Drinks", 60, "Chilled ice tea.", "Drink"],
  ["Cold Coffee", "Drinks", 80, "Chilled cold coffee.", "Drink"]
];

const products = menuData.map((item, index) => ({
  id: index + 1,
  name: item[0],
  category: item[1],
  price: item[2],
  description: item[3],
  tag: item[4],
  image: foodImages[item[1]] || foodImages.Snacks
}));

let cart = {};
let activeCategory = "All";

const $ = selector => document.querySelector(selector);
const money = amount => "₹" + amount.toLocaleString("en-IN");

// ===========================================
// MENU DISPLAY AND FILTERING
// ===========================================

function displayProducts() {
  const searchInput = $("#searchInput");
  const sortSelect = $("#sortSelect");

  const search = searchInput.value.trim().toLowerCase();

  let filtered = products.filter(product => {
    const categoryMatch =
      activeCategory === "All" ||
      product.category === activeCategory;

    const searchText =
      `${product.name} ${product.category} ${product.description} ${product.tag}`
      .toLowerCase();

    return categoryMatch && searchText.includes(search);
  });

  const sort = sortSelect.value;

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  $("#productGrid").innerHTML = filtered.map(product => `
    <article class="product">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.style.display='none'">

        <span class="product-tag">${product.tag}</span>
      </div>

      <div class="product-content">
        <div class="product-heading">
          <h3>${product.name}</h3>
          <span class="product-price">${money(product.price)}</span>
        </div>

        <p>${product.description}</p>

        <button class="add-button" data-add="${product.id}">
          + Add to Order
        </button>
      </div>
    </article>
  `).join("");

  $("#noResults").style.display = filtered.length ? "none" : "block";

  $("#menuStatus").textContent =
    `Showing ${filtered.length} menu item${filtered.length === 1 ? "" : "s"}`;
}

// Category button clicks
$("#categoryButtons").addEventListener("click", event => {
  const button = event.target.closest("[data-cat]");
  if (!button) return;

  activeCategory = button.dataset.cat;

  document.querySelectorAll(".category").forEach(categoryButton => {
    categoryButton.classList.toggle("active", categoryButton === button);
  });

  displayProducts();

  // Bring the filtered menu into view
  $("#menu").scrollIntoView({ behavior: "smooth" });
});

// Search and sort
$("#searchInput").addEventListener("input", displayProducts);
$("#sortSelect").addEventListener("change", displayProducts);

// Reset filters
$("#resetFilters").addEventListener("click", () => {
  activeCategory = "All";
  $("#searchInput").value = "";
  $("#sortSelect").value = "featured";

  document.querySelectorAll(".category").forEach(button => {
    button.classList.toggle("active", button.dataset.cat === "All");
  });

  displayProducts();
});

// ===========================================
// CART FUNCTIONS
// ===========================================

function getCartCount() {
  return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
}

function getCartTotal() {
  return products.reduce((total, product) => {
    return total + product.price * (cart[product.id] || 0);
  }, 0);
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
  showToast("Added to your order!");
}

function changeQuantity(id, amount) {
  cart[id] = (cart[id] || 0) + amount;

  if (cart[id] <= 0) {
    delete cart[id];
  }

  updateCart();
}

function updateCart() {
  const count = getCartCount();
  const total = getCartTotal();

  $("#cartCount").textContent = count;
  $("#mobileCartCount").textContent = count;
  $("#subtotal").textContent = money(total);

  const items = products.filter(product => cart[product.id]);

  if (items.length === 0) {
    $("#cartItems").innerHTML = `
      <div class="empty-cart">
        <strong>Your order is empty.</strong>
        Add something delicious from our menu.
      </div>
    `;
  } else {
    $("#cartItems").innerHTML = items.map(product => `
      <div class="cart-item">
        <div>
          <strong>${product.name}</strong>
          <small>
            ${money(product.price)} each ·
            ${money(product.price * cart[product.id])}
          </small>
        </div>

        <div class="quantity">
          <button data-dec="${product.id}" aria-label="Decrease quantity">−</button>
          <span>${cart[product.id]}</span>
          <button data-inc="${product.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `).join("");
  }

  $("#checkoutBtn").disabled = count === 0;
}

// Delegated product and quantity buttons
document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const increaseButton = event.target.closest("[data-inc]");
  const decreaseButton = event.target.closest("[data-dec]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }

  if (increaseButton) {
    changeQuantity(Number(increaseButton.dataset.inc), 1);
  }

  if (decreaseButton) {
    changeQuantity(Number(decreaseButton.dataset.dec), -1);
  }
});

// ===========================================
// CART DRAWER
// ===========================================

function openCart() {
  $("#drawer").classList.add("show");
  $("#overlay").classList.add("show");
  $("#drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("#drawer").classList.remove("show");
  $("#overlay").classList.remove("show");
  $("#drawer").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

$("#openCart").addEventListener("click", openCart);
$("#mobileCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);

// ===========================================
// CHECKOUT MODAL
// ===========================================

$("#checkoutBtn").addEventListener("click", () => {
  if (getCartCount() === 0) return;

  closeCart();
  $("#checkoutModal").classList.add("show");
});

$("#closeModal").addEventListener("click", () => {
  $("#checkoutModal").classList.remove("show");
});

$("#checkoutModal").addEventListener("click", event => {
  if (event.target.id === "checkoutModal") {
    $("#checkoutModal").classList.remove("show");
  }
});

// ===========================================
// WHATSAPP ORDER
// ===========================================

$("#checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  if (getCartCount() === 0) return;

  const name = $("#custName").value.trim();
  const phone = $("#custPhone").value.trim();

  if (!/^[0-9]{10}$/.test(phone)) {
    showToast("Please enter a valid 10-digit mobile number.");
    return;
  }

  const orderLines = products
    .filter(product => cart[product.id])
    .map(product =>
      `• ${product.name} x ${cart[product.id]} = ${money(product.price * cart[product.id])}`
    );

  const message = [
    "Hello Ritu's Kitchen!",
    "I would like to enquire about this order.",
    "",
    `Customer Name: ${name}`,
    `Mobile Number: ${phone}`,
    `Order Preference: ${$("#orderType").value}`,
    `Address / Area: ${$("#custAddress").value.trim() || "Not provided"}`,
    "",
    "MY ORDER:",
    ...orderLines,
    "",
    `Subtotal: ${money(getCartTotal())}`,
    `Special Instructions: ${$("#custNote").value.trim() || "None"}`,
    "",
    "Please confirm item availability and final amount. Thank you!"
  ].join("\n");

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  // Open WhatsApp with the prepared order.
  window.open(whatsappURL, "_blank", "noopener");

  $("#checkoutModal").classList.remove("show");
  showToast("Your order message is ready in WhatsApp.");
});

// ===========================================
// TOAST NOTIFICATION
// ===========================================

let toastTimer;

function showToast(message) {
  const toast = $("#toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// ===========================================
// INITIALISE WEBSITE
// ===========================================

$("#year").textContent = new Date().getFullYear();

displayProducts();
updateCart();
