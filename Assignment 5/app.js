document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("full-name").value.trim();
  const phone = document.getElementById("phone-no").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  // Validation
  if (name.length < 3) {
    return (message.textContent = "Name must be at least 3 characters long.");
  }
  if (phone.length < 10) {
    return (message.textContent = "Please enter a valid phone number.");
  }
  if (!email.includes("@") || !email.includes(".")) {
    return (message.textContent = "Please enter a valid email address.");
  }
  if (password.length < 6) {
    return (message.textContent = "Password must be at least 6 characters.");
  }

  // Save user data in localStorage
  const user = { name, phone, email, password };
  localStorage.setItem("user", JSON.stringify(user));

  message.textContent = "Account created successfully! Redirecting...";
  message.className = "text-center text-green-600 mt-4 font-medium";

  setTimeout(() => {
    window.location.href = "./SignIn/index.html";
  }, 1500);
});
