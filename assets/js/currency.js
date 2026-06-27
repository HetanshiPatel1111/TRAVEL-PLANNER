// VoyageAI - Currency Converter Module

function initCurrency() {
  renderRatesList();
  calculateExchange();
}

function calculateExchange() {
  const amount = parseFloat(document.getElementById('currency-amount')?.value) || 0;
  const from = document.getElementById('currency-from')?.value || 'USD';
  const to = document.getElementById('currency-to')?.value || 'EUR';
  const resultEl = document.getElementById('currency-result');

  const rates = mockExchangeRates;
  if (!rates[from] || !rates[to]) return;

  // Convert via USD base
  const inUSD = amount / rates[from].rate;
  const converted = inUSD * rates[to].rate;

  if (resultEl) {
    resultEl.value = converted.toFixed(2);
  }
}

function renderRatesList() {
  const list = document.getElementById('currency-rates-list');
  if (!list) return;

  const rates = mockExchangeRates;
  list.innerHTML = Object.entries(rates).map(([code, data]) => {
    const trend = Math.random() > 0.5 ? '▲' : '▼';
    const trendColor = trend === '▲' ? 'var(--emerald-green)' : '#F43F5E';
    return `
      <li class="rate-item">
        <div class="rate-currency">
          <span style="font-size:20px">${getCurrencyFlag(code)}</span>
          <div>
            <strong>${code}</strong>
            <span style="font-size:12px; color:var(--text-muted); display:block;">${getCurrencyName(code)}</span>
          </div>
        </div>
        <div>
          <div class="rate-value">${data.symbol}${data.rate.toFixed(2)}</div>
          <div style="font-size:11px; color:${trendColor}; text-align:right">${trend} vs last week</div>
        </div>
      </li>
    `;
  }).join('');
}

function getCurrencyFlag(code) {
  const flags = {
    USD: '🇺🇸', EUR: '🇪🇺', GBP: '🇬🇧', JPY: '🇯🇵',
    AUD: '🇦🇺', CAD: '🇨🇦', CHF: '🇨🇭', INR: '🇮🇳'
  };
  return flags[code] || '💱';
}

function getCurrencyName(code) {
  const names = {
    USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound',
    JPY: 'Japanese Yen', AUD: 'Aus. Dollar', CAD: 'Can. Dollar',
    CHF: 'Swiss Franc', INR: 'Indian Rupee'
  };
  return names[code] || code;
}

window.initCurrency = initCurrency;
window.calculateExchange = calculateExchange;
