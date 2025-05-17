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


document.addEventListener("DOMContentLoaded", () => {
  const expenseButtons = document.querySelectorAll(".add-expense-btn");

  expenseButtons.forEach((btn) => {
    const card = btn.closest(".category-card");
    const category = card.dataset.catergory;

    
    const totalDisplay = document.createElement("p");
    totalDisplay.className = "total-display";
    card.appendChild(totalDisplay);

    
    let total = parseFloat(localStorage.getItem(`expense-${category}`)) || 0;
    updateDisplay();

    btn.addEventListener("click", () => {
      let input = prompt(`Enter an your money for ${category}:\n`);

      if (input === null) return; 

      input = input.trim();

      const amount = parseFloat(input);
      if (isNaN(amount)) {
        alert("Enter a valid number.");
        return;
      }

      total += amount;
      localStorage.setItem(`expense-${category}`, total);
      updateDisplay();
    });

    function updateDisplay() {
      totalDisplay.textContent = `Total: ${total.toFixed(2)}`;
    }
  });
});