// VoyageAI - Weather Module

let currentWeatherCity = 'japan';

function initWeather() {
  renderFullWeather('japan');
  updateDashWeather();
}

function renderFullWeather(cityKey) {
  const data = mockWeather[cityKey];
  if (!data) return;

  const dest = mockDestinations.find(d => d.id === cityKey);
  const cityName = dest ? `${dest.name}, ${dest.country}` : cityKey;

  const cityEl = document.getElementById('weather-full-city');
  const condEl = document.getElementById('weather-full-condition');
  const tempEl = document.getElementById('weather-full-temp');
  const rainEl = document.getElementById('weather-full-rain');
  const windEl = document.getElementById('weather-full-wind');
  const sunriseEl = document.getElementById('weather-full-sunrise');
  const sunsetEl = document.getElementById('weather-full-sunset');
  const forecastEl = document.getElementById('weather-full-forecast');

  if (cityEl) cityEl.textContent = cityName;
  if (condEl) condEl.textContent = data.condition;
  if (tempEl) tempEl.textContent = `${data.temp}°C`;
  if (rainEl) rainEl.textContent = `${data.rain}%`;
  if (windEl) windEl.textContent = `${data.wind} km/h`;
  if (sunriseEl) sunriseEl.textContent = data.sunrise;
  if (sunsetEl) sunsetEl.textContent = data.sunset;

  if (forecastEl) {
    forecastEl.innerHTML = data.forecast.map(f => `
      <div class="forecast-day">
        <div class="f-day">${f.day}</div>
        <span class="f-icon">${f.icon}</span>
        <div class="f-temp">${f.temp}°</div>
      </div>
    `).join('');
  }

  currentWeatherCity = cityKey;
}

function updateDashWeather() {
  const select = document.getElementById('dash-weather-city');
  const cityKey = select ? select.value : 'switzerland';
  const data = mockWeather[cityKey];
  if (!data) return;

  const container = document.getElementById('dash-weather-content');
  if (!container) return;

  const weatherEmoji = getWeatherEmoji(data.condition);

  container.innerHTML = `
    <div class="weather-dash-icon">${weatherEmoji}</div>
    <div class="weather-dash-temp">${data.temp}°C</div>
    <div class="weather-dash-cond">${data.condition}</div>
    <div class="weather-dash-row">
      <span>💧 ${data.rain}%</span>
      <span>💨 ${data.wind} km/h</span>
    </div>
  `;
}

function getWeatherEmoji(condition) {
  const c = condition.toLowerCase();
  if (c.includes('snow') || c.includes('❄')) return '❄️';
  if (c.includes('rain') || c.includes('monsoon')) return '🌧️';
  if (c.includes('cloud')) return '⛅';
  if (c.includes('wind') || c.includes('brisk')) return '💨';
  if (c.includes('sunny') || c.includes('sun') || c.includes('warm') || c.includes('hot')) return '☀️';
  if (c.includes('storm')) return '⛈️';
  return '🌤️';
}

window.initWeather = initWeather;
window.updateDashWeather = updateDashWeather;
window.renderFullWeather = renderFullWeather;
