const products = {
  ocean: {
    name: "Jelly Lamp - Ocean",
    price: 1499,
    images: [
      "../images/jelly-lamp-blue.jpg",
      "../images/IMG-1.jpg",
      "../images/IMG-2.jpg",
      "../images/IMG-3.jpg"
    ]
  },

  blush: {
    name: "Jelly Lamp - Blush",
    price: 1599,
    images: [
      "../images/jelly-lamp-pink.jpg",
      "../images/IMG-1.jpg",
      "../images/IMG-2.jpg"
    ]
  },

  amber: {
    name: "Jelly Lamp - Amber",
    price: 1499,
    images: [
      "../images/jelly-lamp-amber.jpg",
      "../images/IMG-1.jpg",
      "../images/IMG-2.jpg"
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {

  const cartIcon = document.getElementById("cart-icon");
  const cart = document.getElementById("cart");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");

  let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  // Toggle Cart
  cartIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    cart.classList.toggle("active");
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!cart.contains(e.target) && !cartIcon.contains(e.target)) {
      cart.classList.remove("active");
    }
  });

  cart.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Add to Cart
  window.addToCart = function(name, price) {

  const existingItem = cartItems.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartItems.push({ name, price, quantity: 1 });
  }

  saveCart();
  cart.classList.add("active");
};

const closeCartBtn = document.getElementById("close-cart");

if (closeCartBtn) {
  closeCartBtn.addEventListener("click", () => {
    cart.classList.remove("active");
  });
}

// Increase quantity
window.increaseQty = function(index) {
  cartItems[index].quantity += 1;
  saveCart();
};

// Decrease quantity
window.decreaseQty = function(index) {
  if (cartItems[index].quantity > 1) {
    cartItems[index].quantity -= 1;
  } else {
    cartItems.splice(index, 1);
  }
  saveCart();
};

  // Remove Item
  window.removeItem = function(index) {
    cartItems.splice(index, 1);
    saveCart();
  };

  // Save + Update
  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cartItems));
    updateCart();
  }
  
  // Update UI
  function updateCart() {
  cartItemsContainer.innerHTML = "";

  let total = 0;

  cartItems.forEach((item, index) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
     
  <div class="cart-left">
    <strong>${item.name}</strong><br>
    ₹${item.price} × ${item.quantity}
  </div>

  <div class="cart-right">
    <div class="qty-controls">
      <button onclick="decreaseQty(${index})">-</button>
      <button onclick="increaseQty(${index})">+</button>
    </div>
    <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
  </div>
`;

    cartItemsContainer.appendChild(div);
  });

  cartCount.textContent = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const totalElement = document.getElementById("cart-total");
  if (totalElement) {
    totalElement.innerHTML = `<strong>Total: ₹${total}</strong>`;
  }
}

  // Load cart on page open
  updateCart();

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

if (productId && products[productId]) {
  const product = products[productId];

  // Update title
  document.querySelector(".product-details h2").textContent = product.name;

  // Update price
  document.querySelector(".price").textContent = `₹${product.price}`;

  // Update main image
  const mainImage = document.getElementById("main-image");
  mainImage.src = product.images[0];

  // Update thumbnails
  const thumbContainer = document.querySelector(".thumbnail-container");
  thumbContainer.innerHTML = "";

  product.images.forEach(img => {
    const image = document.createElement("img");
    image.src = img;
    image.onclick = () => {
      mainImage.src = img;
    };
    thumbContainer.appendChild(image);
  });

  // Update Add to Cart button
  document.querySelector(".cart-btn").onclick = () => {
    addToCart(product.name, product.price);
  };

  // Update Buy Now button
  document.querySelector(".buy-btn").onclick = () => {
    buyNow(product.name, product.price);
  };
}

// ⭐ Review System
let selectedRating = 0;

const stars = document.querySelectorAll(".rating-select span");
const reviewText = document.getElementById("review-text");
const submitBtn = document.getElementById("submit-review");
const reviewsList = document.getElementById("reviews-list");

// load reviews based on product
let reviews = JSON.parse(localStorage.getItem(`reviews_${productId}`)) || [];

// click stars
stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    selectedRating = index + 1;

    stars.forEach(s => s.classList.remove("active"));
    for (let i = 0; i < selectedRating; i++) {
      stars[i].classList.add("active");
    }
  });
});

// submit review
submitBtn.addEventListener("click", () => {
  if (!reviewText.value || selectedRating === 0) return;

  const review = {
    text: reviewText.value,
    rating: selectedRating
  };

  reviews.push(review);
  localStorage.setItem(`reviews_${productId}`, JSON.stringify(reviews));

  reviewText.value = "";
  selectedRating = 0;
  stars.forEach(s => s.classList.remove("active"));

  displayReviews();
});

// show reviews
function displayReviews() {
  reviewsList.innerHTML = "";

  reviews.forEach((r, index) => {
    const div = document.createElement("div");
    div.classList.add("review-item");

    div.innerHTML = `
      <div>${"★".repeat(r.rating)}</div>
      <p>${r.text}</p>
      <button class="delete-review" onclick="deleteReview(${index})">Delete</button>
    `;

    reviewsList.appendChild(div);
  });
}

window.deleteReview = function(index) {
  reviews.splice(index, 1);
  localStorage.setItem(`reviews_${productId}`, JSON.stringify(reviews));
  displayReviews();
};

// load on page open
displayReviews();

});

window.openProduct = function(productId) {
  window.location.href = `products/product.html?id=${productId}`;
};

// ✅ WhatsApp Order
window.buyNow = function(name, price) {

  const phoneNumber = "919562098553";

  const message = `Hello, I would like to order:

🛍 *${name}*
💰 Price: ₹${price}

Please confirm availability.

My details:
Name:
Address:
Phone:`;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
};
