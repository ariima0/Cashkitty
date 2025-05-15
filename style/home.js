document.addEventListener("DOMContentLoaded", () => {
  const userData = localStorage.getItem("loggedInUser");

if (!userData) {
window.location.href = "login.html";
return;
}

try {
const user = JSON.parse(userData);

  if (!user?.username) {
  throw new Error("Invalid user data: Missing username");
  }


document.getElementById("user-name").textContent = `Welcome, ${user.username}`;

const currencyElement = document.getElementById("user-currency");
if (user.currency && currencyElement) {
  currencyElement.textContent = `(Currency: ${user.currency})`;

}

} catch (error) {
  console.error("Error loading user data:", error);
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

});


document.getElementById("logout-btn").onclick = () => {
  window.location.href = "login.html";
};
