document.getElementById('signup-form').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const usernameError = document.getElementById('username-error');
    const passwordError = document.getElementById('password-error');
  
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
  
    const users = JSON.parse(localStorage.getItem('users')) || [];
  
    const usernameTaken = users.some(user => user.username === username);
  
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
  
    
    usernameError.textContent = '';
    passwordError.textContent = '';
  
    if (usernameTaken) {
      usernameError.textContent = 'Username is already taken.';
      return;
    }
  
    if (!hasUppercase || !hasNumber) {
      passwordError.textContent = 'Password must have at least one capital letter and one number.';
      return;
    }
  
    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));
  
    alert('Signup successful! You can now log in.');
    window.location.href = 'login.html';
  });
  