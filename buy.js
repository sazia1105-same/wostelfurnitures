document.addEventListener("DOMContentLoaded", () => {

let product = JSON.parse(localStorage.getItem("buyNowItem"));
let user = localStorage.getItem("loggedInUser");

// login check
if(!user){
window.location.href = "login.html";
return;
}

// product check
if(!product){
document.body.innerHTML =
"<p style='text-align:center;margin-top:50px;font-size:20px'>No product selected</p>";
return;
}

// values
let price = Number(product.price);
let qty = product.qty || 1;

// elements
const img = document.getElementById("product-img");
const nameEl = document.getElementById("product-name");
const descEl = document.getElementById("product-desc");
const priceEl = document.getElementById("product-price");
const qtyEl = document.getElementById("product-qty");
const totalEl = document.getElementById("product-total");
const paymentInfo = document.getElementById("payment-info");

// show product
img.src = product.image;
nameEl.innerText = product.name;
descEl.innerText = product.desc || "Premium quality furniture product";
priceEl.innerText = price;
qtyEl.innerText = qty;

function updateTotal(){
let total = price * qty;
totalEl.innerText = total;

let paymentType = document.querySelector('input[name="payment"]:checked').value;

if(paymentType === "Cash on Delivery"){
paymentInfo.innerText = "Online Payment: ₹0 (Pay on delivery)";
}else{
paymentInfo.innerText = "Online Payment: ₹" + total + " (Pay now)";
}
}

updateTotal();

// qty buttons
document.getElementById("increase").onclick = ()=>{
qty++;
qtyEl.innerText = qty;
updateTotal();
}

document.getElementById("decrease").onclick = ()=>{
if(qty>1) qty--;
qtyEl.innerText = qty;
updateTotal();
}

// payment change
document.querySelectorAll('input[name="payment"]').forEach(radio=>{
radio.onchange = updateTotal;
});

// form submit
document.getElementById("buyer-form").onsubmit = (e)=>{
e.preventDefault();

let buyerName = document.getElementById("buyer-name").value.trim();
let buyerPhone = document.getElementById("buyer-phone").value.trim();
let buyerAddress = document.getElementById("buyer-address").value.trim();
let buyerEmail = document.getElementById("buyer-email").value.trim();
let payment = document.querySelector('input[name="payment"]:checked').value;

if(!buyerName || !buyerPhone || !buyerAddress){
alert("Please fill all required details!");
return;
}

if(payment === "Online Payment"){
let ok = confirm("Proceed to pay ₹" + (price*qty) + " ?");
if(!ok) return;
alert("Payment Successful ✅");
}

let orderDetails = {
product: product.name,
image: product.image,
qty: qty,
price: price,
total: price*qty,
buyerName,
buyerPhone,
buyerAddress,
buyerEmail,
payment
};

localStorage.setItem("lastOrder", JSON.stringify(orderDetails));
window.location.href = "order.html";
}

// remove item
document.getElementById("remove-item").onclick = ()=>{
localStorage.removeItem("buyNowItem");
location.reload();
}

});