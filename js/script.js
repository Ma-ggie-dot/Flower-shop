const products = [
  { name: "Rose", price: 500, image: "images/rose.jpg" },
  { name: "Tulip", price: 700, image: "images/tulip.jpg" },
  { name: "Sunflower", price: 600, image: "images/sunflower.jpg" }
];

let cart = [];

const container = document.getElementById("product-list");

// -------------------
// DISPLAY PRODUCTS
// -------------------
function displayProducts() {
    container.innerHTML = ""; // important (prevents duplication)
  products.forEach((product, index) => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
      <img src="${product.image}">
      <h3>${product.name}</h3>
      <p>KES ${product.price}</p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;

    container.appendChild(div);
  });
}

// -------------------
// ADD TO CART
// -------------------
function addToCart(index) {
  const product = products[index];

  let existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  displayCart();
}

// -------------------
// DISPLAY CART
// -------------------
function displayCart() {
  const cartContainer = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");

  cartContainer.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    cartContainer.innerHTML += `
      <div class="cart-item">
        <h4>${item.name}</h4>
        <p>KES ${item.price} x ${item.quantity}</p>

        <div>
          <button onclick="increaseQty(${index})">+</button>
          <button onclick="decreaseQty(${index})">-</button>
          <button onclick="removeFromCart(${index})">Remove</button>
        </div>
      </div>
    `;
  });

  totalDisplay.innerText = "Total: KES " + total;
}

// -------------------
// REMOVE ITEM
// -------------------
function removeFromCart(index) {
  cart.splice(index, 1);
  displayCart();
}

// -------------------
// INCREASE QTY
// -------------------
function increaseQty(index) {
  cart[index].quantity += 1;
  displayCart();
}

// -------------------
// DECREASE QTY
// -------------------
function decreaseQty(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }
  displayCart();
}

// INIT
displayProducts();
function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}