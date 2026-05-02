const products = [
  { name: "Rose", price: 500, image: "images/rose.jpg" },
  { name: "Tulip", price: 700, image: "images/tulip.jpg" },
  { name: "Sunflower", price: 600, image: "images/sunflower.jpg" }
];

const container = document.getElementById("products");

function displayProducts() {
  products.forEach((product, index) => {
    const div = document.createElement("div");

    div.innerHTML = `
      <img src="${product.image}" width="150">
      <h3>${product.name}</h3>
      <p>KES ${product.price}</p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;

    container.appendChild(div);
  });
}

function addToCart(index) {
  alert(products[index].name + " added to cart");
}

displayProducts();