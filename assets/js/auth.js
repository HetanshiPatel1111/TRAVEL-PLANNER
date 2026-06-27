// VoyageAI - Authentication Module

let currentUser = null;

function openAuthModal(mode = 'login') {
  const modal = document.getElementById('auth-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  switchAuthSubform(mode);
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function switchAuthSubform(mode) {
  const forms = ['login', 'signup', 'forgot'];
  forms.forEach(f => {
    const el = document.getElementById(`auth-${f}-form`);
    if (el) el.classList.add('hidden');
  });
  const target = document.getElementById(`auth-${mode}-form`);
  if (target) target.classList.remove('hidden');

  // Update toggle text
  const toggleText = document.getElementById('auth-toggle-text');
  const toggleLink = document.getElementById('auth-toggle-link');
  if (mode === 'login') {
    if (toggleText) toggleText.textContent = "Don't have an account?";
    if (toggleLink) toggleLink.textContent = 'Sign Up';
  } else if (mode === 'signup') {
    if (toggleText) toggleText.textContent = 'Already have an account?';
    if (toggleLink) toggleLink.textContent = 'Log In';
  }
}

function toggleAuthModes() {
  const loginForm = document.getElementById('auth-login-form');
  if (loginForm.classList.contains('hidden')) {
    switchAuthSubform('login');
  } else {
    switchAuthSubform('signup');
  }
}

function handleMockAuth(event, type) {
  event.preventDefault();
  let name = 'Alex Rivera';
  let email = 'alex@voyage.ai';

  if (type === 'signup') {
    name = document.getElementById('signup-name').value || name;
    email = document.getElementById('signup-email').value || email;
    showToast('🚀 Account created! Welcome aboard.', 'success');
  } else if (type === 'login') {
    email = document.getElementById('login-email').value || email;
    showToast('👋 Welcome back! Logging you in...', 'info');
  } else if (type === 'forgot') {
    showToast('📧 Recovery link sent to your email!', 'success');
    closeAuthModal();
    return;
  }

  currentUser = { name, email };

  setTimeout(() => {
    closeAuthModal();
    launchDashboard(name, email);
  }, 800);
}

function handleGoogleSignIn() {
  showToast('🔐 Simulating Google Auth...', 'info');
  const mockUser = { name: 'Alex Rivera', email: 'alex.rivera@gmail.com' };
  currentUser = mockUser;
  setTimeout(() => {
    closeAuthModal();
    launchDashboard(mockUser.name, mockUser.email);
  }, 900);
}

function launchDashboard(name = 'Alex Rivera', email = 'alex@voyage.ai') {
  // Hide landing
  const homeView = document.getElementById('view-home');
  if (homeView) homeView.style.display = 'none';

  // Show dashboard
  const dash = document.getElementById('dashboard-shell');
  if (dash) dash.classList.remove('hidden');

  // Set user name
  const nameEls = document.querySelectorAll('#sidebar-user-name, #dash-user-name, #profile-name');
  nameEls.forEach(el => {
    if (el) el.textContent = el.id === 'dash-user-name' ? name.split(' ')[0] : name;
  });

  const emailEl = document.getElementById('profile-email');
  if (emailEl) emailEl.textContent = email;

  // Initialize all dashboard modules
  if (typeof initDashboard === 'function') initDashboard();
  if (typeof initBudget === 'function') initBudget();
  if (typeof initPacking === 'function') initPacking();
  if (typeof initWeather === 'function') initWeather();
  if (typeof initCurrency === 'function') initCurrency();
  if (typeof initMaps === 'function') initMaps();
  if (typeof initExplore === 'function') initExplore();

  showToast(`🌍 Welcome, ${name.split(' ')[0]}! Your dashboard is ready.`, 'success');
}

function handleLogout() {
  currentUser = null;
  const dash = document.getElementById('dashboard-shell');
  if (dash) dash.classList.add('hidden');
  const homeView = document.getElementById('view-home');
  if (homeView) homeView.style.display = '';
  showToast('👋 Logged out successfully. See you soon!', 'info');
}

// Close modal when clicking outside
document.getElementById('auth-modal').addEventListener('click', function(e) {
  if (e.target === this) closeAuthModal();
});

window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.switchAuthSubform = switchAuthSubform;
window.toggleAuthModes = toggleAuthModes;
window.handleMockAuth = handleMockAuth;
window.handleGoogleSignIn = handleGoogleSignIn;
window.handleLogout = handleLogout;
window.currentUser = currentUser;
