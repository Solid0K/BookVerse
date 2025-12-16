let cart = JSON.parse(localStorage.getItem("cart")) || [];

const prices = {
  "Naruto": 499,
  "Attack on Titans": 299,
  "Batman:Long Halloween": 699,
  "All Star Superman": 599,
  "Fire and Blood": 999,
  "Witcher": 999
};

function addToCart(book) {
  cart.push(book);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(book + " added to cart!");
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function displayCart() {
  let list = document.getElementById("cartItems");
  let total = 0;

  if (!list) return;

  list.innerHTML = "";

  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${item} - ₹${prices[item]}
      <button class="btn secondary" onclick="removeFromCart(${index})">Remove</button>
    `;
    list.appendChild(li);
    total += prices[item];
  });

  document.getElementById("totalPrice").innerText =
    "Total: ₹" + total;
}

displayCart();
