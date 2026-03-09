let cartCount = 0;
const buttons = document.querySelectorAll("button");
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    cartCount++;
    alert("Item added to cart! 🛍️");
  });
});


// 🛒 Basic Cart Functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to render cart items
function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const subtotalElem = document.getElementById('subtotal');
  
  if (!cartItems) return; // Page safety
  
  cartItems.innerHTML = '';
  let subtotal = 0;

  cart.forEach((item, index) => {
    const total = item.price * item.quantity;
    subtotal += total;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td><img src="${item.image}" alt="${item.name}"> ${item.name}</td>
      <td>₹${item.price}</td>
      <td><input type="number" min="1" value="${item.quantity}" data-index="${index}" class="qty-input"></td>
      <td>₹${total}</td>
      <td><button class="remove-btn" data-index="${index}">Remove</button></td>
    `;
    cartItems.appendChild(row);
  });

  subtotalElem.textContent = subtotal;
  localStorage.setItem('cart', JSON.stringify(cart));

  // Quantity change event
  document.querySelectorAll('.qty-input').forEach(input => {
    input.addEventListener('change', e => {
      const index = e.target.getAttribute('data-index');
      cart[index].quantity = parseInt(e.target.value);
      renderCart();
    });
  });

  // Remove item event
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const index = e.target.getAttribute('data-index');
      cart.splice(index, 1);
      renderCart();
    });
  });
}

// Render cart on page load
renderCart();



function searchProducts() {
  let input = document.getElementById("searchBar").value.toLowerCase();
  let productCards = document.getElementsByClassName("product-card");

  for (let card of productCards) {
    let productName = card.getElementsByTagName("h3")[0].innerText.toLowerCase();
    if (productName.includes(input)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  }
}
