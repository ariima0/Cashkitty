document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("login-form");
  
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();
    const users = JSON.parse(localStorage.getItem("users")) || [];
  
      const matchedUser = users.find(user => user.username.toLowerCase() === username.toLowerCase() && 
      user.password === password
  );

  
      if (matchedUser) {

        localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
        window.location.href = "home.html";
      } else {
        alert("Invalid username or password.");
      }
    });
  });
  