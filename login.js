// LOGIN FUNCTION
function loginUser(event) {
  event.preventDefault();

  const emailInput = document.querySelector('input[type="email"]');
  const passwordInput = document.querySelector('input[type="password"]');

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();

  // Get users
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check user
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("❌ Invalid Email or Password");
    return;
  }

  // Save login
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  alert("✅ Login Successful!");

  // 🔥 BUY FLOW CHECK
  const buyItem = localStorage.getItem("buyNowItem");

  if (buyItem) {
    window.location.href = "buy.html";
  } else {
    window.location.href = "index.html";
  }
}