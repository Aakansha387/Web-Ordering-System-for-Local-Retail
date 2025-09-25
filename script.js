const products = [
  {
    name: "Amul Milk",
    category: "Dairy",
    image: "https://cdn.grofers.com/app/assets/products/sliding_images/jpeg/89cb3ef5-0003-4100-bcf4-f97092f30997.jpg?ts=1712325592",
    variants: [
      { size: "500ml", price: 30 },
      { size: "1L", price: 60 }
    ]
  },
  {
    name: "Lays Chips",
    category: "Snacks",
    image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/7806dadc-a3c9-4cec-869f-90879c1f345c.png",
    variants: [
      { size: "50g", price: 20 },
      { size: "100g", price: 40 }
    ]
  },
  {
    name: "Coca Cola",
    category: "Beverages",
    image: "https://cdn.grofers.com/app/images/products/sliding_image/10557a.jpg?ts=1690813220",
    variants: [
      { size: "500ml", price: 40 },
      { size: "1.25L", price: 50 },
      { size: "2L", price: 100 }
    ]
  }
];

let cart = [];
let currentCategory = "All";

function renderProducts() {
  const container = document.getElementById("products");
  container.innerHTML = "";

  const filtered = currentCategory === "All"
    ? products
    : products.filter(p => p.category === currentCategory);

  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    const variantOptions = product.variants.map(v =>
      `<option value="${v.size}">${v.size} - ₹${v.price}</option>`
    ).join("");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <select id="variant-${product.name}">
        ${variantOptions}
      </select>
      <button onclick="addToCart('${product.name}')">Add</button>
    `;

    container.appendChild(card);
  });
}

function addToCart(productName) {
  const product = products.find(p => p.name === productName);
  const select = document.getElementById(`variant-${product.name}`);
  const selectedSize = select.value.split(" - ")[0];
  const selectedVariant = product.variants.find(v => v.size === selectedSize);

  // Check if item already exists in cart
  const existingItem = cart.find(item => item.name === product.name && item.size === selectedVariant.size);
  if (existingItem) {
    existingItem.quantity += 1; // Increase qty
  } else {
    cart.push({ name: product.name, size: selectedVariant.size, price: selectedVariant.price, quantity: 1 });
  }

  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      ${item.name} (${item.size}) - ₹${item.price} x ${item.quantity} = ₹${item.price * item.quantity}
      <div class="cart-controls">
        <button onclick="decreaseQuantity(${index})">-</button>
        <span>${item.quantity}</span>
        <button onclick="increaseQuantity(${index})">+</button>
        <button onclick="removeFromCart(${index})">🗑️</button>
      </div>
    `;

    cartItems.appendChild(div);
  });

  document.getElementById("total").innerText = `Total: ₹${total}`;
}

function increaseQuantity(index) {
  cart[index].quantity += 1;
  updateCart();
}

function decreaseQuantity(index) {
  cart[index].quantity -= 1;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1); // Remove if 0
  }
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let message = "Hello! I want to order:\n";
  cart.forEach(item => {
    message += `- ${item.name} (${item.size}) x${item.quantity} = ₹${item.price * item.quantity}\n`;
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  message += `Total: ₹${total}`;

  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/919871856845?text=${encodedMessage}`, "_blank");
}

function filterByCategory(category) {
  currentCategory = category;
  renderProducts();

  document.querySelectorAll("#category-list li").forEach(li => li.classList.remove("active"));
  const selectedLi = [...document.querySelectorAll("#category-list li")].find(li => li.innerText.includes(category));
  if (selectedLi) selectedLi.classList.add("active");
}

function searchProducts() {
  const input = document.getElementById("searchBar").value.toLowerCase();
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(input)
  );

  const container = document.getElementById("products");
  container.innerHTML = "";

  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    const variantOptions = product.variants.map(v =>
      `<option value="${v.size}">${v.size} - ₹${v.price}</option>`
    ).join("");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <select id="variant-${product.name}">
        ${variantOptions}
      </select>
      <button onclick="addToCart('${product.name}')">Add</button>
    `;

    container.appendChild(card);
  });
}

// Initial render
renderProducts();
