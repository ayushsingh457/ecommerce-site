// =====================
// PRODUCT DATA
// =====================
const products = [
  { id: 1, name: "Shoes", price: 50, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Watch", price: 80, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Bag", price: 30, image: "https://via.placeholder.com/200" }
];

// =====================
// LOAD PRODUCTS
// =====================
function loadProducts() {
  const container = document.getElementById("products");

  if (!container) return;

  container.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.image}" />
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${p.id})" class="btn">Add to Cart</button>
    </div>
  `).join('');
}

// =====================
// CART FUNCTIONALITY
// =====================
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  let cart = getCart();
  let item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveCart(cart);
  alert("Added to cart!");
}

// =====================
// LOAD CART PAGE
// =====================
function loadCart() {
  const container = document.getElementById("cart");

  if (!container) return;

  let cart = getCart();

  container.innerHTML = cart.map(item => {
    let product = products.find(p => p.id === item.id);

    return `
      <div>
        <h3>${product.name}</h3>
        <p>${item.qty}</p>
        <button onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
  }).join('');
}

function removeItem(id) {
  let cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  loadCart();
  alert("Item removed");
}

// =====================
// DARK MODE
// =====================
function toggleDark() {
  document.body.classList.toggle("dark");
}

// =====================
// FORM VALIDATION
// =====================
function validateForm(e) {
  e.preventDefault();
  alert("Form submitted successfully!");
}

// =====================
// INIT
// =====================
loadProducts();
loadCart();