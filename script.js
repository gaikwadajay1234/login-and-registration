// Tab switching
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  loginForm.classList.add("active");
  registerForm.classList.remove("active");
});

registerTab.addEventListener("click", () => {
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  registerForm.classList.add("active");
  loginForm.classList.remove("active");
});

// Registration logic
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("registerUsername").value;
  const password = document.getElementById("registerPassword").value;
  const message = document.getElementById("registerMessage");

  if (localStorage.getItem(username)) {
    message.textContent = "Username already exists!";
    return;
  }

  localStorage.setItem(username, password);
  message.style.color = "green";
  message.textContent = "Registration successful! You can login now.";
  document.getElementById("registerForm").reset();
});

// Login logic
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;
  const message = document.getElementById("loginMessage");

  const storedPassword = localStorage.getItem(username);
  if (storedPassword === password) {
    message.style.color = "green";
    message.textContent = "Login successful!";
    document.getElementById("loginForm").reset();
    // Redirect or load new page here if needed
  } else {
    message.style.color = "red";
    message.textContent = "Invalid username or password!";
  }
});
