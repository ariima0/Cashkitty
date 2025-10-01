
// ADD SAVED USER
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



//ADD EXPENSE

document.addEventListener("DOMContentLoaded", () => {
  const userData = localStorage.getItem("loggedInUser");
  if (!userData) {
    alert("No user is currently logged in.");
    return;
  }

  const user = JSON.parse(userData);
  const username = user.username;

  const expenseButtons = document.querySelectorAll(".add-expense-btn");

  expenseButtons.forEach((btn) => {
    const card = btn.closest(".category-card");
    const category = card.dataset.category;

    let totalDisplay = card.querySelector(".total-display");
    if (!totalDisplay) {
      totalDisplay = document.createElement("p");
      totalDisplay.className = "total-display";
      card.appendChild(totalDisplay);
    }

    const totalKey = `expense-${username}-${category}`;
    let total = parseFloat(localStorage.getItem(totalKey)) || 0;
    updateDisplay();

    btn.addEventListener("click", () => {
      let input = prompt(`Enter your expense for ${category}:`);
      if (input === null) return;

      input = input.trim();
      const amount = parseFloat(input);

      if (isNaN(amount)) {
        alert("Please enter a valid number.");
        return;
      }

      const historyKey = `history-${username}-${category}`;
      const history = JSON.parse(localStorage.getItem(historyKey)) || [];
      history.push({ amount, date: new Date().toISOString() });
      localStorage.setItem(historyKey, JSON.stringify(history));

      total += amount;
      localStorage.setItem(totalKey, total);
      updateDisplay();

      document.dispatchEvent(new Event("expenseUpdated"));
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
})



// Recurring expense
document.addEventListener("DOMContentLoaded", function() {
  const userData = localStorage.getItem("loggedInUser");
  if (!userData) {
    console.error("No user logged in");
    return;
  }

  const user = JSON.parse(userData);
  const username = user.username;

  const defaultCategories = ["Food", "Rent", "Utilities"];
  const rawCustomCategories = JSON.parse(localStorage.getItem(`categories-${username}`)) || [];
  const allCategories = [...new Set([...defaultCategories, ...rawCustomCategories])];

  const recurringAddBtn = document.getElementById("recurring-add-btn");
  const recurringDeleteBtn = document.getElementById("recurring-delete-btn");

  recurringAddBtn.addEventListener("click", function() {
    const category = prompt(`Enter category (Available: ${allCategories.join(", ")}):`);
    if (!category) return;

    const matchedCategory = allCategories.find(
      c => c.toLowerCase() === category.trim().toLowerCase()
    );

    if (!matchedCategory) {
      alert(`Invalid category. Must be one of: ${allCategories.join(", ")}`);
      return;
    }

    const amount = parseFloat(prompt("Enter amount:"));
    if (isNaN(amount)) {
      alert("Must be a valid number");
      return;
    }

    const frequency = prompt("Enter frequency (week/month):")?.toLowerCase();
    if (!["week", "month"].includes(frequency)) {
      alert("Must be 'week' or 'month'");
      return;
    }

    const recurringKey = `recurring-${username}`;
    const recurringList = JSON.parse(localStorage.getItem(recurringKey)) || [];
    
    const newExpense = {
      category: matchedCategory,
      amount,
      frequency,
      createdAt: new Date().toISOString(),
      lastApplied: new Date().toISOString()
    };

    const expenseKey = `expense-${username}-${matchedCategory}`;
    const currentTotal = parseFloat(localStorage.getItem(expenseKey)) || 0;
    localStorage.setItem(expenseKey, currentTotal + amount);

    localStorage.setItem(
      recurringKey,
      JSON.stringify([...recurringList, newExpense])
    );

    updateCategoryTotal(matchedCategory, currentTotal + amount);
    
    alert(`£${amount} added to ${matchedCategory} (will repeat ${frequency}ly)`);
  });

  recurringDeleteBtn.addEventListener("click", function() {
    const recurringKey = `recurring-${username}`;
    const recurringList = JSON.parse(localStorage.getItem(recurringKey)) || [];

    if (recurringList.length === 0) {
      alert("No recurring expenses found to delete");
      return;
    }

    const expenseList = recurringList.map((expense, index) => 
      `${index + 1}. ${expense.category} (£${expense.amount} ${expense.frequency}ly)`
    ).join("\n");

    const choice = parseInt(prompt(`Which recurring expense to delete?\n${expenseList}`));
    
    if (isNaN(choice) || choice < 1 || choice > recurringList.length) {
      alert("Invalid selection");
      return;
    }

    const updatedList = recurringList.filter((_, index) => index !== choice - 1);
    localStorage.setItem(recurringKey, JSON.stringify(updatedList));
    
    alert("Recurring expense deleted successfully");
  });

  function updateCategoryTotal(category, total) {
    const card = document.querySelector(`.category-card[data-category="${category}"]`);
    if (card) {
      const display = card.querySelector(".total-display");
      if (display) {
        display.textContent = `Total: ${total.toFixed(2)}`;
      }
    }
  }
});








//SPENDING REPORT

document.addEventListener("DOMContentLoaded", () => {
  const userData = localStorage.getItem("loggedInUser");
  if (!userData) {
    console.log("User not logged in.");
    return;
  }
  const user = JSON.parse(userData);
  const username = user.username;

  let monthlyChart;

  function drawMonthlyChart(username) {
    const defaultCategories = ["Food", "Rent", "Utilities"];
    const customCategories = JSON.parse(localStorage.getItem(`categories-${username}`)) || [];
    const allCategories = [...new Set([...defaultCategories, ...customCategories.map(c => c.toLowerCase())])];

    const expenses = allCategories.map(cat => {
      const key = `expense-${username}-${cat}`;
      const value = parseFloat(localStorage.getItem(key)) || 0;
      return { category: cat, amount: value };
    });

    const labels = expenses.map(e => e.category.charAt(0).toUpperCase() + e.category.slice(1));
    const data = expenses.map(e => e.amount);

    const ctx = document.getElementById('monthlyReportChart').getContext('2d');

    if (monthlyChart) {
      monthlyChart.destroy();
    }

    monthlyChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Monthly Spending',
          data: data,
          backgroundColor: '#ee94be',
          borderColor: '#d1739b',
          borderWidth: 1,
        }]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 10
            }
          }
        },
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  }

  drawMonthlyChart(username); 
});

