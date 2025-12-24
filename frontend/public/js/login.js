/**
 * Login Page JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // Check if already logged in
  checkAuthStatus();

  // Setup form submission
  const loginForm = document.getElementById('login-form');
  loginForm.addEventListener('submit', handleLogin);
});

async function checkAuthStatus() {
  try {
    const response = await apiClient.get('/auth/check');
    if (response.authenticated) {
      // Already logged in, redirect to admin
      window.location.href = '/admin.html';
    }
  } catch (error) {
    // Not logged in, stay on login page
    console.log('Not authenticated');
  }
}

async function handleLogin(e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const errorDiv = document.getElementById('error-message');
  const errorText = document.getElementById('error-text');
  const loginBtn = document.getElementById('login-btn');

  // Hide previous errors
  errorDiv.classList.add('hidden');

  // Validate inputs
  if (!username || !password) {
    showError('請輸入帳號和密碼');
    return;
  }

  // Disable button and show loading state
  loginBtn.disabled = true;
  loginBtn.innerHTML = `
    <div class="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
    <span>登入中...</span>
  `;

  try {
    const response = await apiClient.post('/auth/login', {
      username,
      password
    });

    if (response.success) {
      // Show success message briefly
      loginBtn.innerHTML = `
        <i data-lucide="check" class="h-4 w-4"></i>
        <span>登入成功</span>
      `;
      lucide.createIcons();

      // Redirect to admin page
      setTimeout(() => {
        window.location.href = '/admin.html';
      }, 500);
    } else {
      showError(response.message || '登入失敗');
      resetButton();
    }
  } catch (error) {
    console.error('Login error:', error);
    showError(error.message || '登入失敗，請檢查帳號密碼');
    resetButton();
  }
}

function showError(message) {
  const errorDiv = document.getElementById('error-message');
  const errorText = document.getElementById('error-text');

  errorText.textContent = message;
  errorDiv.classList.remove('hidden');
  lucide.createIcons();
}

function resetButton() {
  const loginBtn = document.getElementById('login-btn');
  loginBtn.disabled = false;
  loginBtn.innerHTML = `
    <span>登入</span>
    <i data-lucide="log-in" class="h-4 w-4"></i>
  `;
  lucide.createIcons();
}
