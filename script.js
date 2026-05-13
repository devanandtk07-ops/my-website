let items = 0;
let total = 0;

function addToCart(price) {
  items++;
  total += price;
  document.getElementById("cart").innerText = 
    "Items: " + items + " | Total: $" + total;
}