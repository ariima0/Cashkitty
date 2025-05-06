const user = JSON.parse(localStorage.getItem("loggedInUser"));
if (!user) {
  window.location.href = "login.html";
} else {
  document.getElementById("user-name").textContent = `Welcome, ${user.username}`;
}