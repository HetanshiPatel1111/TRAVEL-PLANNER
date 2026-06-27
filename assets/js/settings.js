// VoyageAI - Settings Module

function saveSettings() {
  const darkMode = document.getElementById('settings-darkmode')?.checked;
  const currency = document.getElementById('settings-currency')?.value;
  const lang = document.getElementById('settings-language')?.value;

  // Apply dark mode
  if (darkMode !== undefined) {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    syncThemeIcon(darkMode);
  }

  showToast('⚙️ Settings saved successfully!', 'success');
}

function syncSettingsToggle() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const toggle = document.getElementById('settings-darkmode');
  if (toggle) toggle.checked = isDark;
}

window.saveSettings = saveSettings;
window.syncSettingsToggle = syncSettingsToggle;
