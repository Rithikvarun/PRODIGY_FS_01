let users = JSON.parse(localStorage.getItem("users")) || [];

function register() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let role = document.getElementById("role").value;

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  users.push({ name, email, password, role });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registered Successfully");
  location.href = "login.html";
}

function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let remember = document.getElementById("remember").checked;

  let user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    alert("Invalid credentials");
    return;
  }

  let session = { email: user.email, role: user.role, time: Date.now() };
  (remember ? localStorage : sessionStorage).setItem("session", JSON.stringify(session));

  if (user.role === "admin") location.href = "admin.html";
  else location.href = "dashboard.html";
}

function protectPage(role) {
  let session = JSON.parse(localStorage.getItem("session")) ||
                JSON.parse(sessionStorage.getItem("session"));

  if (!session || session.role !== role) {
    alert("Unauthorized Access");
    location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("session");
  sessionStorage.removeItem("session");
  location.href = "login.html";
}

function resetPassword() {
  let email = document.getElementById("email").value;
  let newPassword = document.getElementById("newPassword").value;

  let user = users.find(u => u.email === email);
  if (!user) {
    alert("Email not found");
    return;
  }

  user.password = newPassword;
  localStorage.setItem("users", JSON.stringify(users));
  alert("Password Reset Successful");
  location.href = "login.html";
}
