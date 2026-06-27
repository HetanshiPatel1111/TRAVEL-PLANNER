// VoyageAI - Budget Planner Module

let budgetState = {
  total: 3000,
  expenses: [
    { id: 1, category: 'flights', desc: 'Round-trip flight NY→Tokyo', cost: 850, icon: '✈️' },
    { id: 2, category: 'hotels', desc: 'Boutique Hotel - 3 Nights', cost: 420, icon: '🏨' }
  ]
};

const categoryIcons = {
  flights: '✈️',
  hotels: '🏨',
  food: '🍣',
  shopping: '🛍️',
  activities: '🪂',
  transport: '🚇'
};

let dashBudgetChart = null;

function initBudget() {
  renderTransactionList();
  updateBudgetDisplay();
}

function handleAddExpense(event) {
  event.preventDefault();
  const cat = document.getElementById('budget-category').value;
  const desc = document.getElementById('budget-desc').value.trim();
  const cost = parseFloat(document.getElementById('budget-cost').value) || 0;

  if (!desc || cost <= 0) {
    showToast('Please fill in all fields with a valid amount.', 'error');
    return;
  }

  const newItem = {
    id: Date.now(),
    category: cat,
    desc,
    cost,
    icon: categoryIcons[cat] || '💳'
  };

  budgetState.expenses.push(newItem);
  renderTransactionList();
  updateBudgetDisplay();

  // Reset form
  document.getElementById('budget-desc').value = '';
  document.getElementById('budget-cost').value = '';

  showToast(`✅ Expense "${desc}" ($${cost}) added!`, 'success');
}

function deleteExpense(id) {
  budgetState.expenses = budgetState.expenses.filter(e => e.id !== id);
  renderTransactionList();
  updateBudgetDisplay();
  showToast('🗑️ Expense removed.', 'info');
}

function renderTransactionList() {
  const list = document.getElementById('budget-transaction-items');
  if (!list) return;

  if (budgetState.expenses.length === 0) {
    list.innerHTML = '<li style="text-align:center; color: var(--text-muted); padding: 20px; font-size:13px;">No expenses added yet.</li>';
    return;
  }

  list.innerHTML = budgetState.expenses.map(exp => `
    <li class="transaction-item">
      <span class="transaction-icon">${exp.icon}</span>
      <span class="transaction-desc">${exp.desc}</span>
      <span class="transaction-amount">-$${exp.cost.toFixed(2)}</span>
      <button class="transaction-delete" onclick="deleteExpense(${exp.id})" title="Remove">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </li>
  `).join('');
}

function updateBudgetDisplay() {
  const spent = budgetState.expenses.reduce((s, e) => s + e.cost, 0);
  const remaining = budgetState.total - spent;
  const pct = Math.min(100, Math.round((spent / budgetState.total) * 100));

  const totalEl = document.getElementById('budget-disp-total');
  const spentEl = document.getElementById('budget-disp-spent');
  const remainingEl = document.getElementById('budget-disp-remaining');
  const pctEl = document.getElementById('budget-disp-percent');
  const fillEl = document.getElementById('budget-progress-fill');

  if (totalEl) totalEl.textContent = `$${budgetState.total.toLocaleString()}`;
  if (spentEl) spentEl.textContent = `$${spent.toFixed(0)}`;
  if (remainingEl) remainingEl.textContent = `$${Math.max(0, remaining).toFixed(0)}`;
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (fillEl) {
    fillEl.style.width = pct + '%';
    fillEl.style.background = pct > 80
      ? 'linear-gradient(135deg, #F43F5E, #FB923C)'
      : pct > 60
      ? 'linear-gradient(135deg, #FB923C, #FCD34D)'
      : 'var(--gradient-primary)';
  }

  // Update dashboard donut chart
  updateDashDonutChart(spent, remaining > 0 ? remaining : 0);
}

function updateDashDonutChart(spent, remaining) {
  const canvas = document.getElementById('dashBudgetChart');
  if (!canvas) return;
  if (typeof Chart === 'undefined') return;

  if (dashBudgetChart) {
    dashBudgetChart.data.datasets[0].data = [spent, remaining];
    dashBudgetChart.update();
    return;
  }

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  dashBudgetChart = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: ['Spent', 'Remaining'],
      datasets: [{
        data: [spent, remaining],
        backgroundColor: ['#7C3AED', '#10B981'],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      cutout: '70%',
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` $${ctx.raw.toFixed(0)}`
          }
        }
      }
    }
  });
}

window.initBudget = initBudget;
window.handleAddExpense = handleAddExpense;
window.deleteExpense = deleteExpense;
window.budgetState = budgetState;
