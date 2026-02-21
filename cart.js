let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.getElementById("cart-container");
let totalBox = document.getElementById("total");

// Render Cart
function renderCart(){
  container.innerHTML = "";
  let total = 0;

  if(cart.length === 0){
    container.innerHTML = "<p class='empty'>Your cart is empty</p>";
    totalBox.innerText = "₹ 0";
    return;
  }

  cart.forEach((item, i) => {

    let price = Number(item.price.toString().replace(/[^0-9]/g,""));
    let qty = item.qty || 1;
    let itemTotal = price * qty;
    total += itemTotal;

    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p class="desc">${item.desc || "Premium quality furniture product"}</p>
          <p>Price: ₹${price}</p>

          <div class="qty-box">
            <button onclick="decrease(${i})">-</button>
            <span>${qty}</span>
            <button onclick="increase(${i})">+</button>
          </div>

          <p class="item-total">Item Total: ₹${itemTotal}</p>

          <button class="buy-now-btn" onclick="buyNow(${i})">
            Buy Now
          </button>
        </div>

        <button class="remove-btn" onclick="removeItem(${i})">
          Remove
        </button>
      </div>
    `;
  });

  totalBox.innerText = "₹ " + total;
}

// Increase qty
function increase(i){
  cart[i].qty = (cart[i].qty || 1) + 1;
  update();
}

// Decrease qty
function decrease(i){
  if((cart[i].qty || 1) > 1){
    cart[i].qty--;
  }
  update();
}

// Remove item
function removeItem(i){
  cart.splice(i,1);
  update();
}

// ✅ BUY NOW (FIXED)
function buyNow(i){
  let selectedProduct = cart[i];

  // ensure qty exists
  selectedProduct.qty = selectedProduct.qty || 1;

  localStorage.setItem("buyNowItem", JSON.stringify(selectedProduct));
  window.location.href = "buy.html";
}

// Update cart storage + UI
function update(){
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();