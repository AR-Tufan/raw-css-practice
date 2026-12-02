const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const alertBox = document.getElementById("alert-box");
const forgotLink = document.getElementById("forgot-link");

function showAlert(message, type = "info") {
  alertBox.textContent = message;
  alertBox.classList.remove(
    "hidden",
    "bg-red-50",
    "text-red-700",
    "border-red-200",
    "bg-emerald-50",
    "text-emerald-700",
    "border-emerald-200",
    "bg-blue-50",
    "text-blue-700",
    "border-blue-200"
  );

  if (type === "error") {
    alertBox.classList.add("bg-red-50", "text-red-700", "border-red-200");
  } else if (type === "success") {
    alertBox.classList.add("bg-emerald-50", "text-emerald-700", "border-emerald-200");
  } else {
    alertBox.classList.add("bg-blue-50", "text-blue-700", "border-blue-200");
  }
}

function hideAlert() {
  alertBox.classList.add("hidden");
}

function switchTab(mode) {
  const isLogin = mode === "login";
  hideAlert();

  loginForm.classList.toggle("hidden", !isLogin);
  registerForm.classList.toggle("hidden", isLogin);

  loginTab.setAttribute("aria-selected", String(isLogin));
  registerTab.setAttribute("aria-selected", String(!isLogin));

  loginTab.className = isLogin
    ? "py-2 text-sm font-semibold rounded-lg bg-white text-slate-900 transition"
    : "py-2 text-sm font-semibold rounded-lg text-slate-600 hover:text-slate-900 transition";

  registerTab.className = !isLogin
    ? "py-2 text-sm font-semibold rounded-lg bg-white text-slate-900 transition"
    : "py-2 text-sm font-semibold rounded-lg text-slate-600 hover:text-slate-900 transition";
}

loginTab.addEventListener("click", () => switchTab("login"));
registerTab.addEventListener("click", () => switchTab("register"));

document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.togglePassword);
    if (!input) return;
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    btn.textContent = isHidden ? "Hide" : "Show";
  });
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  if (!isValidEmail(email)) {
    return showAlert("Please enter a valid email address.", "error");
  }
  if (!password) {
    return showAlert("Please enter your password.", "error");
  }

  showAlert(`Login form validated for ${email} (demo frontend).`, "success");
  loginForm.reset();
});

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("register-name").value.trim();
  const email = document.getElementById("register-email").value.trim();
  const password = document.getElementById("register-password").value;
  const confirm = document.getElementById("register-confirm").value;

  if (!name) {
    return showAlert("Please enter your full name.", "error");
  }
  if (!isValidEmail(email)) {
    return showAlert("Please enter a valid email address.", "error");
  }
  if (password.length < 6) {
    return showAlert("Password must be at least 6 characters long.", "error");
  }
  if (password !== confirm) {
    return showAlert("Passwords do not match.", "error");
  }

  showAlert(`Account ready for ${name} (${email}) — demo frontend.`, "success");
  registerForm.reset();
});

forgotLink.addEventListener("click", (e) => {
  e.preventDefault();
  showAlert("Password reset flow is not connected yet (practice UI).", "info");
});
