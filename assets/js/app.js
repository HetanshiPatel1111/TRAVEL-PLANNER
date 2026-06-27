// VoyageAI - Main App Controller

/* =================== NAVIGATION =================== */
function navigateTo(view) {
  const home = document.getElementById('view-home');
  if (home && view === 'home') {
    home.style.display = '';
    const dash = document.getElementById('dashboard-shell');
    if (dash) dash.classList.add('hidden');
  }
}

function navigateToDashboard(viewName) {
  // Hide all subviews
  document.querySelectorAll('.dashboard-subview').forEach(el => el.classList.remove('active'));

  // Show selected
  const target = document.getElementById(`subview-${viewName}`);
  if (target) target.classList.add('active');

  // Update sidebar active state
  document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
  const menuItem = document.querySelector(`.menu-item[data-view="${viewName}"]`);
  if (menuItem) menuItem.classList.add('active');

  // Update topbar title
  const titles = {
    dashboard: 'Dashboard Overview',
    planner: 'AI Trip Planner',
    explore: 'Explore Destinations',
    'saved-trips': 'Saved Journeys',
    budget: 'Budget Planner',
    packing: 'Packing Assistant',
    weather: 'Weather Forecast',
    maps: 'Interactive Maps',
    currency: 'Currency Converter',
    chat: 'AI Travel Chat',
    profile: 'My Profile',
    settings: 'Settings'
  };
  const titleEl = document.getElementById('dashboard-view-title');
  if (titleEl) titleEl.textContent = titles[viewName] || 'Dashboard';

  // Lazy-init maps only when Maps tab opens
  if (viewName === 'maps') {
    setTimeout(() => initLeafletMap(), 100);
  }

  // Scroll content back to top
  const content = document.querySelector('.dashboard-content');
  if (content) content.scrollTop = 0;
}

/* =================== DASHBOARD INIT =================== */
function initDashboard() {
  renderTrendingGrid();
  renderDashUpcomingTrips();
  updateDashWeather();
  updateBudgetDisplay();
  syncSettingsToggle();
}

/* =================== TRENDING DESTINATIONS (HOMEPAGE) =================== */
function renderTrendingGrid() {
  const grid = document.getElementById('trending-grid-home');
  if (!grid) return;

  const featured = mockDestinations.slice(0, 4);
  grid.innerHTML = featured.map(dest => `
    <div class="dest-card" onclick="quickSearchHero('${dest.name}'); openAuthModal('signup');">
      <img class="dest-card-img" src="${dest.image}" alt="${dest.name}" loading="lazy">
      ${dest.recommendationBadge ? `<div class="recommendation-badge">${dest.recommendationBadge}</div>` : ''}
      <div class="dest-card-body">
        <h3>${dest.name}</h3>
        <p>${dest.country}</p>
        <div class="dest-card-meta">
          <span class="dest-rating"><i class="fa-solid fa-star"></i> ${dest.rating}</span>
          <span class="dest-budget">${dest.budgetEstimate}</span>
        </div>
      </div>
    </div>
  `).join('');
}

/* =================== EXPLORE PAGE =================== */
function initExplore() {
  renderExploreGrid(mockDestinations);
  renderSavedTrips();
}

function renderExploreGrid(destinations) {
  const grid = document.getElementById('explore-grid-destinations');
  if (!grid) return;

  if (destinations.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:60px 20px; color:var(--text-muted);">
      <i class="fa-solid fa-compass" style="font-size:40px; opacity:0.3; display:block; margin-bottom:12px;"></i>
      No destinations match your filter.
    </div>`;
    return;
  }

  grid.innerHTML = destinations.map(dest => `
    <div class="explore-dest-card" onclick="openDestinationModal('${dest.id}')">
      <div class="recommendation-badge">${dest.recommendationBadge || 'Featured'}</div>
      <img class="explore-card-img" src="${dest.image}" alt="${dest.name}" loading="lazy">
      <div class="explore-card-body">
        <h3>${dest.name}</h3>
        <p>${dest.description.substring(0, 90)}...</p>
        <div class="explore-card-tags">
          ${dest.tags.map(t => `<span class="explore-tag">${t}</span>`).join('')}
        </div>
        <div class="explore-card-footer">
          <span class="explore-rating"><i class="fa-solid fa-star"></i> ${dest.rating} · ${dest.budgetEstimate}</span>
          <button class="btn btn-primary" style="padding:6px 14px; font-size:12px;" onclick="event.stopPropagation(); planFromExplore('${dest.id}')">
            Plan Trip
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterExploreDestinations() {
  const search = (document.getElementById('explore-search-input')?.value || '').toLowerCase();
  const season = document.getElementById('explore-filter-season')?.value || 'all';
  const budget = document.getElementById('explore-filter-budget')?.value || 'all';

  let filtered = mockDestinations.filter(dest => {
    const matchSearch = !search ||
      dest.name.toLowerCase().includes(search) ||
      dest.country.toLowerCase().includes(search) ||
      dest.tags.some(t => t.toLowerCase().includes(search));

    const matchSeason = season === 'all' || dest.bestSeason.includes(season);
    const matchBudget = budget === 'all' || dest.budgetEstimate.includes(budget);

    return matchSearch && matchSeason && matchBudget;
  });

  renderExploreGrid(filtered);
}

function planFromExplore(destId) {
  const dest = mockDestinations.find(d => d.id === destId);
  if (!dest) return;
  navigateToDashboard('planner');
  setTimeout(() => {
    const input = document.getElementById('plan-destination');
    if (input) input.value = dest.name;
  }, 200);
}

function openDestinationModal(destId) {
  const dest = mockDestinations.find(d => d.id === destId);
  if (!dest) return;
  showToast(`✈️ ${dest.name} - ${dest.country} | ${dest.bestSeason}`, 'info');
}

/* =================== SAVED TRIPS =================== */
function renderSavedTrips() {
  const grid = document.getElementById('saved-trips-grid');
  if (!grid) return;

  const savedDests = mockDestinations.slice(0, 3);
  grid.innerHTML = savedDests.map(dest => `
    <div class="explore-dest-card saved-trip-card">
      <img class="explore-card-img" src="${dest.image}" alt="${dest.name}" loading="lazy">
      <div class="explore-card-body">
        <h3>${dest.name}</h3>
        <p style="font-size:12px; color: var(--text-muted); margin-bottom:10px;">${dest.country} · ${dest.budgetEstimate}/person</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-primary" style="padding:7px 14px; font-size:12px;" onclick="planFromExplore('${dest.id}')">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Re-plan
          </button>
          <button class="btn btn-secondary" style="padding:7px 14px; font-size:12px;" onclick="showToast('🗺 Maps view loaded!','info'); navigateToDashboard('maps')">
            <i class="fa-solid fa-map"></i> Maps
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

/* =================== DASHBOARD TRIPS LIST =================== */
function renderDashUpcomingTrips() {
  const list = document.getElementById('dash-trips-list');
  if (!list) return;

  const upcoming = mockDestinations.slice(0, 3);
  list.innerHTML = upcoming.map(dest => `
    <div class="trip-card-v" onclick="planFromExplore('${dest.id}')">
      <img class="trip-card-v-img" src="${dest.image}" alt="${dest.name}">
      <div class="trip-card-v-info">
        <h4>${dest.name}</h4>
        <span>${dest.country} · ${dest.budgetEstimate}</span>
      </div>
      <div class="trip-card-v-badge">${dest.recommendationBadge || 'Saved'}</div>
    </div>
  `).join('');
}

/* =================== THEME TOGGLE =================== */
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  syncThemeIcon(!isDark);
  syncSettingsToggle();
}

function syncThemeIcon(isDark) {
  const icon = document.getElementById('theme-indicator-icon');
  if (icon) {
    icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

/* =================== SIDEBAR TOGGLE =================== */
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) sidebar.classList.toggle('collapsed');
}

function toggleMobileNav() {
  showToast('📱 Mobile menu – use the dashboard after signing in!', 'info');
}

/* =================== NOTIFICATIONS =================== */
function showNotificationAlert() {
  showToast('🔔 No new notifications at this time.', 'info');
}

/* =================== TOAST SYSTEM =================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fadeout');
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}

/* =================== INIT ON DOM READY =================== */
document.addEventListener('DOMContentLoaded', () => {
  renderTrendingGrid();

  // Set default theme
  const html = document.documentElement;
  if (!html.getAttribute('data-theme')) {
    html.setAttribute('data-theme', 'light');
  }
});

// Expose globals
window.navigateTo = navigateTo;
window.navigateToDashboard = navigateToDashboard;
window.initDashboard = initDashboard;
window.renderTrendingGrid = renderTrendingGrid;
window.initExplore = initExplore;
window.filterExploreDestinations = filterExploreDestinations;
window.planFromExplore = planFromExplore;
window.openDestinationModal = openDestinationModal;
window.toggleTheme = toggleTheme;
window.syncThemeIcon = syncThemeIcon;
window.toggleSidebar = toggleSidebar;
window.toggleMobileNav = toggleMobileNav;
window.showNotificationAlert = showNotificationAlert;
window.showToast = showToast;
