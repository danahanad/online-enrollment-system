
function getUsers() {
  return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}


function registerUser() {
  const email = document.getElementById('reg-email')?.value.trim();
  const password = document.getElementById('reg-pw')?.value.trim();

  if (!email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  let users = getUsers();

  const exists = users.find(u => u.email === email);
  if (exists) {
    alert("User already exists.");
    return;
  }

  users.push({
    email,
    password
  });

  saveUsers(users);

  alert("Registration successful!");
  window.location.href = "login.html";
}


function doLogin() {
  const id = document.getElementById('login-id')?.value.trim();
  const pw = document.getElementById('login-pw')?.value.trim();

  if (!id || !pw) {
    showAlert("Please fill in all fields.");
    return;
  }

  let users = getUsers();

  const user = users.find(u => u.email === id && u.password === pw);

  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = "dashboard.html";
  } else {
    showAlert("Invalid credentials.");
  }
}


function resetPassword() {
  const email = document.getElementById('reset-email')?.value.trim();
  const newPw = document.getElementById('new-password')?.value.trim();

  if (!email || !newPw) {
    alert("Please fill in all fields.");
    return;
  }

  let users = getUsers();

  const userIndex = users.findIndex(u => u.email === email);

  if (userIndex === -1) {
    alert("User not found.");
    return;
  }

  users[userIndex].password = newPw;

  saveUsers(users);

  alert("Password updated!");
  window.location.href = "login.html";
}


function checkAuth() {
  const user = localStorage.getItem('currentUser');

  if (!user) {
    window.location.href = "login.html";
  }
}


function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = "login.html";
}


function showUser() {
  const user = JSON.parse(localStorage.getItem('currentUser'));

  if (user) {
    const el = document.getElementById('user-email');
    if (el) el.textContent = user.email;
  }
}


function showAlert(message) {
  const a = document.getElementById('login-alert');
  if (a) {
    a.textContent = message;
    a.style.display = 'flex';
  } else {
    alert(message);
  }
}