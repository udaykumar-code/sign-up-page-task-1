
const DEMO_EMAIL = "user@example.com";
const DEMO_PASSWORD = "Password123";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signin-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const message = document.getElementById("message");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop form from reloading the page

    // Trim values to avoid whitespace issues
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Basic client-side checks
    if (!email || !password) {
      showMessage("Please enter email and password.", "error");
      return;
    }

    // Email format quick check
    if (!isValidEmail(email)) {
      showMessage("Please enter a valid email address.", "error");
      return;
    }

    // Check credentials (demo only)
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      showMessage("Signing in...", "success");

      setTimeout(() => {
        window.location.href = "welcome.html";
      }, 600);
    }
    else {
      (email !== DEMO_EMAIL || password !== DEMO_PASSWORD)
      window.location.href = "wrong.html";
    }

    // else {
    //   showMessage("Email or password is incorrect. Try again.", "error");
    //   // Optionally clear password field
    //   passwordInput.value = "";
    //   passwordInput.focus();
    // }
  });

  function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + (type === "error" ? "error" : "success");
  }

  function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
});








9