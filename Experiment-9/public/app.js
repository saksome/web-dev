const authView = document.getElementById('authView');
const userView = document.getElementById('userView');
const authForm = document.getElementById('authForm');
const nameField = document.getElementById('nameField');
const nameInput = document.getElementById('name');
const passwordInput = document.getElementById('password');
const statusText = document.getElementById('status');
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const submitButton = document.getElementById('submitButton');

let mode = 'login';

function setMode(nextMode) {
  mode = nextMode;
  const registering = mode === 'register';
  nameField.classList.toggle('hidden', !registering);
  nameInput.required = registering;
  passwordInput.autocomplete = registering ? 'new-password' : 'current-password';
  loginTab.classList.toggle('active', !registering);
  registerTab.classList.toggle('active', registering);
  submitButton.textContent = registering ? 'Create account' : 'Login securely';
  statusText.textContent = '';
}

loginTab.addEventListener('click', () => setMode('login'));
registerTab.addEventListener('click', () => setMode('register'));

authForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  statusText.textContent = 'Please wait...';
  const payload = {
    email: document.getElementById('email').value.trim(),
    password: passwordInput.value
  };
  if (mode === 'register') payload.name = nameInput.value.trim();

  try {
    const response = await fetch(`/api/auth/${mode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Something went wrong.');
    statusText.textContent = data.message;
    showUser(data.user);
    authForm.reset();
  } catch (error) {
    statusText.textContent = error.message;
  }
});

function showUser(user) {
  document.getElementById('userName').textContent = user.name;
  document.getElementById('userEmail').textContent = user.email;
  authView.classList.add('hidden');
  userView.classList.remove('hidden');
}

async function checkSession() {
  try {
    const response = await fetch('/api/auth/me', { credentials: 'same-origin' });
    if (!response.ok) return;
    const data = await response.json();
    showUser(data.user);
  } catch (_error) {
    // The visitor is not logged in; keep the login form visible.
  }
}

document.getElementById('logoutButton').addEventListener('click', async () => {
  const userStatus = document.getElementById('userStatus');
  try {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'same-origin'
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Logout failed.');
    userStatus.textContent = data.message;
    userView.classList.add('hidden');
    authView.classList.remove('hidden');
    setMode('login');
  } catch (error) {
    userStatus.textContent = error.message;
  }
});

checkSession();
