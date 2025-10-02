// ====== Navbar Dropdown (Desktop) ======
document.querySelectorAll(".dropdown > a").forEach(dropdownToggle => {
  dropdownToggle.addEventListener("click", (e) => {
    e.preventDefault();
    const parent = dropdownToggle.parentElement;
    parent.classList.toggle("active");
  });
});


// ===== Reliable: show nav only while hero is visible (IntersectionObserver) =====
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const hero = document.querySelector(".hero");

  if (!nav) {
    console.warn("Navbar element not found (selector: nav).");
    return;
  }
  if (!hero) {
    console.warn("Hero element not found (selector: .hero). Make sure the hero has class='hero'.");
    // If no hero, keep nav visible
    nav.classList.add("nav-visible");
    return;
  }

  // Initial state: assume visible while on top of page
  nav.classList.add("nav-visible");

  // IntersectionObserver callback: when hero is visible -> show nav, when NOT visible -> hide nav
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.05) {
        // Hero is in view
        nav.classList.remove("nav-hidden");
        nav.classList.add("nav-visible");
      } else {
        // Hero is out of view
        nav.classList.remove("nav-visible");
        nav.classList.add("nav-hidden");
      }
    });
  }, {
    root: null,
    threshold: [0, 0.05, 0.25] // small thresholds to make it responsive to small view changes
  });

  io.observe(hero);

  // Keep behavior correct on resize (hero height may change)
  window.addEventListener("resize", () => {
    // force a re-evaluation
    io.unobserve(hero);
    io.observe(hero);
  });
});



// Close dropdown when clicking elsewhere
document.addEventListener("click", (e) => {
  document.querySelectorAll(".dropdown-menu").forEach(menu => {
    if (!menu.parentElement.contains(e.target)) {
      menu.classList.remove("show");
    }
  });
});

// ====== Mobile Dropdown ======
document.querySelectorAll(".mobile-dropdown-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    const content = btn.nextElementSibling;
    content.classList.toggle("show");
  });
});

// ====== Hamburger Toggle ======
const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

// ====== CART SYSTEM ======
function addToCart(name, price, img, id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, img, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showToast(`${name} added to cart ✅`);
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const desktopCount = document.getElementById("cart-count");
  const mobileCount = document.getElementById("cart-count-mobile");

  if (desktopCount) desktopCount.innerText = count;
  if (mobileCount) mobileCount.innerText = count;
}

// Initialize cart count on load
updateCartCount();

// ====== FAVORITES ======
function addToFavorites(name) {
  showToast(`${name} added to favorites ❤️`);
}

// ====== QUICK VIEW MODAL ======
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-img");
const modalPrice = document.getElementById("modal-price");
const closeModalBtn = document.querySelector(".modal .close");

function openModal(name, img, price, id) {
  modal.style.display = "flex";
  modalTitle.textContent = name;
  modalImage.src = img;
  modalPrice.textContent = `₦${price.toLocaleString()}`;

  // Add to cart directly from modal
  document.getElementById("modal-add-cart").onclick = () =>
    addToCart(name, price, img, id);
}

function closeModal() {
  modal.style.display = "none";
}

if (closeModalBtn) {
  closeModalBtn.onclick = closeModal;
}
window.onclick = (e) => {
  if (e.target == modal) closeModal();
};

// ====== FILTER PRODUCTS ======
const filterBtns = document.querySelectorAll(".filter-btns button");
const cards = document.querySelectorAll(".collection-grid .card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    let filter = btn.getAttribute("data-filter");
    cards.forEach(card => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ====== TOAST NOTIFICATIONS ======
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  document.getElementById("toast-container").appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");
    toast.remove();
  }, 3000);
};


// FORM VALIDATION
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let valid = true;

  // Fields
  const name = document.getElementById("name");
  const phone = document.getElementById("phone");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  // Errors
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const successMsg = document.getElementById("successMsg");

  // Reset messages
  [nameError, phoneError, emailError, messageError].forEach(err => {
    err.style.display = "none";
  });
  successMsg.style.display = "none";

  // Regex patterns
  const namePattern = /^[A-Za-z\s]+$/;  
  const phonePattern = /^\+234\s\d{3}\s\d{4}\s\d{3}$/;  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  
  const messagePattern = /^[A-Za-z0-9\s]+$/;  

  // Name validation
  if (!namePattern.test(name.value.trim())) {
    nameError.textContent = "Name should contain letters only.";
    nameError.style.display = "block";
    valid = false;
  }

  // Phone validation
  if (!phonePattern.test(phone.value.trim())) {
    phoneError.textContent = "Phone format must be: +234 000 0000 000";
    phoneError.style.display = "block";
    valid = false;
  }

  // Email validation
  if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = "Enter a valid email address.";
    emailError.style.display = "block";
    valid = false;
  }

  // Message validation
  if (!messagePattern.test(message.value.trim())) {
    messageError.textContent = "Message can only contain letters and numbers.";
    messageError.style.display = "block";
    valid = false;
  }

  // Success
  if (valid) {
    successMsg.textContent = "✅ Your message has been sent successfully!";
    successMsg.style.display = "block";

    // Reset form
    name.value = "";
    phone.value = "";
    email.value = "";
    message.value = "";
  }
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let valid = true;

  // Name: letters only
  const name = document.getElementById("name");
  const nameError = name.nextElementSibling;
  if (!/^[A-Za-z\s]+$/.test(name.value)) {
    nameError.textContent = "Name should contain letters only.";
    valid = false;
  } else {
    nameError.textContent = "";
  }

  // Phone: +234 903 8716 426
  const phone = document.getElementById("phone");
  const phoneError = phone.nextElementSibling;
  if (!/^\+234\s\d{3}\s\d{4}\s\d{3}$/.test(phone.value)) {
    phoneError.textContent = "Phone must be in format +234 903 8716 426.";
    valid = false;
  } else {
    phoneError.textContent = "";
  }

  // Message: text only
  const message = document.getElementById("message");
  const msgError = message.nextElementSibling;
  if (!/^[A-Za-z\s.,!?']+$/.test(message.value)) {
    msgError.textContent = "Message should contain text only.";
    valid = false;
  } else {
    msgError.textContent = "";
  }

  if (valid) {
    alert("Message sent successfully!");
    this.reset();
  }
});
