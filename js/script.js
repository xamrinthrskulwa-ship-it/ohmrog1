// 🔐 login
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "ohmrog" && pass === "ohmrog") {
    localStorage.setItem("login", "true");
    window.location.href = "home.html";
  } else {
    document.getElementById("error").innerText = "❌ ข้อมูลไม่ถูกต้อง";
  }
}

// 🔒 ป้องกันเข้า index ตรง
function checkLogin() {
  if (localStorage.getItem("login") !== "true") {
    window.location.href = "index.html";
  }
}

// 🚪 logout
function logout() {
  localStorage.removeItem("login");
  window.location.href = "index.html";
}