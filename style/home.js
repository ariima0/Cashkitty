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
      let input = prompt(`Enter your cash for ${category}:\n`);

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

//ADD CATERGORIES

document.addEventListener("DOMContentLoaded", function () {
  const userData = localStorage.getItem("loggedInUser");
  if (!userData) {
    window.location.href = "login.html";
    return;
  }

  const user = JSON.parse(userData);
  const username = user.username;
  const storageKey = (prefix, category) => `${prefix}-${username}-${category}`;

  let categories = JSON.parse(localStorage.getItem(`categories-${username}`)) || [];

  categories.forEach(category => {
    createCategoryCard(category);
  });

  function createCategoryCard(name) {
    const categoryGrid = document.querySelector(".category-grid");
    const card = document.createElement("div");
    card.className = "category-card";
    card.dataset.category = name;


    
    card.innerHTML = `
      <span class="category-title">${name}</span>
      <button class="dots-btn">⋯</button>
      <div class="dropdown hidden">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
      <button class="add-expense-btn">Add Expense</button>
      <p class="total-display">Total: 0.00</p>
    `;

    let total = parseFloat(localStorage.getItem(storageKey("expense", name))) || 0;
    card.querySelector(".total-display").textContent = `Total: ${total.toFixed(2)}`;

    card.querySelector(".dots-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const dropdown = card.querySelector(".dropdown");

      document.querySelectorAll(".dropdown").forEach(d => {
        if (d !== dropdown) d.classList.add("hidden");
      });

      dropdown.classList.toggle("show");
    });

    card.querySelector(".edit-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const newName = prompt("Rename category:", name);
      if (newName && newName.trim() !== "") {
        const trimmedName = newName.trim();
        if (!categories.includes(trimmedName)) {
          const index = categories.indexOf(name);
          categories[index] = trimmedName;
          localStorage.setItem(`categories-${username}`, JSON.stringify(categories));

          localStorage.setItem(storageKey("expense", trimmedName), localStorage.getItem(storageKey("expense", name)) || "0");
          localStorage.removeItem(storageKey("expense", name));

          card.dataset.category = trimmedName;
          card.querySelector(".category-title").textContent = trimmedName;
          name = trimmedName;
        } else {
          alert("Category already exists!");
        }
      }
      card.querySelector(".dropdown").classList.add("hidden");
    });

    card.querySelector(".delete-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (confirm(`Delete "${name}" and all its expenses?`)) {
        categories = categories.filter(c => c !== name);
        localStorage.setItem(`categories-${username}`, JSON.stringify(categories));
        localStorage.removeItem(storageKey("expense", name));
        card.remove();
      }
    });

    card.querySelector(".add-expense-btn").addEventListener("click", () => {
      const amount = parseFloat(prompt(`Enter amount for ${name}:`)) || 0;
      total += amount;
      localStorage.setItem(storageKey("expense", name), total);
      card.querySelector(".total-display").textContent = `Total: ${total.toFixed(2)}`;
    });

    categoryGrid.appendChild(card);
  }

  document.querySelector(".hover-card button").addEventListener("click", function () {
    const name = prompt("New category name:");
    if (name && name.trim() !== "" && !categories.includes(name)) {
      categories.push(name);
      localStorage.setItem(`categories-${username}`, JSON.stringify(categories));
      createCategoryCard(name);
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown") && !e.target.classList.contains("dots-btn")) {
      document.querySelectorAll(".dropdown").forEach(d => {
        d.classList.add("hidden");
      });
    }
  });
});