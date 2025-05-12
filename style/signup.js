document.getElementById('signup-form').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm-password').value.trim();
    const currency = document.getElementById('currency').value;
    
    const usernameError = document.getElementById('username-error');
    const passwordError = document.getElementById('password-error');
    const confirmError = document.getElementById('confirm-error');
    
    

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim(); 
  
    if (!username || !password|| !confirmPassword) {
      alert("Username and password are required!");
      return; 
  }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const usernameTaken = users.some(user => user.username === username);
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
  
    usernameError.textContent = '';
    passwordError.textContent = '';
    confirmError.textContent = '';

    if (usernameTaken) {
      usernameError.textContent = 'Username is already taken.';
      return;
    }
  
    if (!hasUppercase || !hasNumber) {
      passwordError.textContent = 'Password must have at least one capital letter and one number.';
      return;
    }
    
    if (password !== confirmPassword) {
      confirmError.textContent = "Passwords don't match!";
      return;
  }
    
    users.push({ username, password, currency });
    localStorage.setItem('users', JSON.stringify(users));
  
    console.log('New user saved:', { username, password, currency }); 
    alert('Signup successful! You can now log in.');
    window.location.href = 'login.html';
  });
  