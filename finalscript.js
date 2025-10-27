// cart.js — shared by all pages
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartDisplay() {
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = cart.length;
  });
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartDisplay();
  alert(`${name} added to cart!`);
}

function goToCart() {
  window.location.href = "cart.html";
}

updateCartDisplay();



