document.getElementById("signinForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  const userData = JSON.parse(localStorage.getItem("user"));

  if (!userData) {
    message.textContent = "No account found. Please Sign Up first.";
    message.className = "text-center text-red-500 mt-4 font-medium";
    return;
  }

  if (email === userData.email && password === userData.password) {
    message.textContent = "Login successful! 🎉";
    message.className = "text-center text-green-600 mt-4 font-medium";

    setTimeout(() => {
      alert(`Welcome ${userData.name}!`);
      // You can redirect to your main dashboard here
    }, 1000);
  } else {
    message.textContent = "Invalid email or password.";
    message.className = "text-center text-red-500 mt-4 font-medium";
  }
});
