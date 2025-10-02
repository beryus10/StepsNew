document.addEventListener("DOMContentLoaded", () => {
  renderCart();
});

// ===== Render Cart Items =====
function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
    cartTotal.textContent = "0";
    updateCartCount();
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-info">
        <h4>${item.name}</h4>
        <p>₦${item.price.toLocaleString()}</p>
        <div class="qty-control">
          <button onclick="changeQty(${index}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
        </div>
        <p class="subtotal">Subtotal: ₦${itemTotal.toLocaleString()}</p>
      </div>
      <button class="remove-btn" onclick="removeItem(${index})">❌</button>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartTotal.textContent = total.toLocaleString();
  updateCartCount();
}

// ===== Change Quantity =====
function changeQty(index, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].qty += change;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// ===== Remove Item =====
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// ===== Update Cart Count =====
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const cartCountDesktop = document.getElementById("cart-count");
  if (cartCountDesktop) cartCountDesktop.textContent = count;
}
