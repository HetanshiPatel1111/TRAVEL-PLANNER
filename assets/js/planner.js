// VoyageAI - AI Trip Planner Module

let activeTrip = null;

const loadingStatuses = [
  'Analyzing destination coordinates...',
  'Mapping local attractions & hotspots...',
  'Crafting personalized schedule...',
  'Calculating budget distribution...',
  'Refining hotel & restaurant picks...',
  'Finalizing your perfect itinerary...'
];

function triggerHeroPlan() {
  const input = document.getElementById('hero-dest-input');
  const dest = input ? input.value.trim() : '';
  if (!dest) {
    showToast('Please enter a destination first!', 'error');
    return;
  }
  openAuthModal('signup');
}

function quickSearchHero(dest) {
  const input = document.getElementById('hero-dest-input');
  if (input) input.value = dest;
}

function quickSearchForm(dest) {
  navigateToDashboard('planner');
  setTimeout(() => {
    const input = document.getElementById('plan-destination');
    if (input) input.value = dest;
  }, 200);
}

function generateAITrip(event) {
  event.preventDefault();

  const destination = document.getElementById('plan-destination').value.trim();
  const budget = parseInt(document.getElementById('plan-budget').value) || 2000;
  const days = parseInt(document.getElementById('plan-days').value) || 3;
  const travelers = document.getElementById('plan-travelers').value;
  const style = document.getElementById('plan-style').value;

  if (!destination) {
    showToast('Please enter a destination!', 'error');
    return;
  }

  // Show loading
  document.getElementById('planner-default-state').classList.add('hidden');
  document.getElementById('planner-render-state').classList.add('hidden');
  document.getElementById('planner-loading-state').classList.remove('hidden');

  // Animate progress
  let progress = 10;
  let statusIdx = 0;
  const progressFill = document.getElementById('loading-progress-fill');
  const statusText = document.getElementById('planner-loading-status');

  const interval = setInterval(() => {
    progress += Math.random() * 18 + 6;
    if (progress > 95) progress = 95;
    if (progressFill) progressFill.style.width = progress + '%';
    if (statusText && statusIdx < loadingStatuses.length) {
      statusText.textContent = loadingStatuses[statusIdx++];
    }
  }, 500);

  // Simulate AI processing
  setTimeout(() => {
    clearInterval(interval);
    if (progressFill) progressFill.style.width = '100%';

    setTimeout(() => {
      renderItinerary(destination, budget, days, travelers, style);
    }, 400);
  }, 3200);
}

function renderItinerary(destination, budget, days, travelers, style) {
  document.getElementById('planner-loading-state').classList.add('hidden');
  document.getElementById('planner-render-state').classList.remove('hidden');

  // Try to match known destinations
  const destKey = Object.keys(mockItineraries).find(k => destination.toLowerCase().includes(k));
  const known = destKey ? mockItineraries[destKey] : null;

  // Title & meta
  const titleEl = document.getElementById('rendered-title');
  const metaEl = document.getElementById('rendered-meta');
  if (titleEl) titleEl.textContent = `${destination} Voyage`;
  if (metaEl) metaEl.textContent = `${days} Days • ${capitalizeFirst(travelers)} • ${capitalizeFirst(style)}`;

  // Build days (use known data or generate mock)
  const container = document.getElementById('rendered-itinerary-timeline');
  container.innerHTML = '';

  const itinDays = known ? known.days.slice(0, days) : generateMockDays(destination, days, budget);

  itinDays.forEach((day, i) => {
    container.appendChild(buildDayBlock(day, i));
  });

  // Fill remaining days if needed
  if (itinDays.length < days) {
    for (let i = itinDays.length; i < days; i++) {
      const mock = generateMockDays(destination, 1, budget, i + 1)[0];
      container.appendChild(buildDayBlock(mock, i));
    }
  }

  activeTrip = { destination, budget, days, travelers, style, itinDays };

  // Update maps if open
  if (destKey && typeof updateMap === 'function') {
    const dest = mockDestinations.find(d => d.id === destKey);
    if (dest) updateMap(dest.coords, dest.name);
  }

  showToast(`✨ ${destination} itinerary is ready!`, 'success');
}

function buildDayBlock(day, index) {
  const block = document.createElement('div');
  block.className = 'day-block';

  const events = [
    { slot: 'morning', icon: '☀️', label: 'Morning', cls: 'morning' },
    { slot: 'afternoon', icon: '🌤️', label: 'Afternoon', cls: 'afternoon' },
    { slot: 'evening', icon: '🌙', label: 'Evening', cls: 'evening' }
  ];

  const eventsHTML = events.map(e => {
    const ev = day[e.slot];
    if (!ev) return '';
    return `
      <div class="timeline-event">
        <div class="event-time-icon ${e.cls}">${e.icon}</div>
        <div class="event-body">
          <h4>${ev.title}</h4>
          <p>${ev.desc}</p>
          <span class="event-cost">~$${ev.cost}</span>
        </div>
      </div>
    `;
  }).join('');

  block.innerHTML = `
    <div class="day-header">
      <div class="day-number">${day.day || index + 1}</div>
      <h3>${day.title}</h3>
      <span class="day-budget">~$${day.budget}</span>
    </div>
    <div class="timeline-events">
      ${eventsHTML}
    </div>
    <div class="day-extras">
      ${day.hotel ? `<span class="extra-item">🏨 ${day.hotel}</span>` : ''}
      ${day.food ? `<span class="extra-item">🍽 ${day.food}</span>` : ''}
    </div>
  `;

  return block;
}

function generateMockDays(destination, count, totalBudget, startDay = 1) {
  const days = [];
  const perDay = Math.round(totalBudget / (count * 1.5));
  const activities = [
    { title: 'Morning City Walk', desc: `Explore the bustling streets and local markets of ${destination}. Grab local street food for breakfast.`, cost: 15 },
    { title: 'Museum & Heritage Tour', desc: `Visit the premier cultural museum and historical landmark in ${destination}'s old quarter.`, cost: 25 },
    { title: 'Local Food Tasting Tour', desc: `Join a guided food tasting tour sampling ${destination}'s most iconic culinary specialties.`, cost: 45 },
    { title: 'Scenic Viewpoint Hike', desc: `Trek to the famous viewpoint offering panoramic views over ${destination}'s landscape.`, cost: 10 },
    { title: 'Evening Market', desc: `Browse the vibrant night market with arts, crafts, and mouthwatering street food.`, cost: 30 }
  ];

  for (let i = 0; i < count; i++) {
    const a1 = activities[(i * 3) % activities.length];
    const a2 = activities[(i * 3 + 1) % activities.length];
    const a3 = activities[(i * 3 + 2) % activities.length];
    days.push({
      day: startDay + i,
      title: `Day ${startDay + i} – Exploring ${destination}`,
      morning: { title: a1.title, desc: a1.desc, cost: a1.cost },
      afternoon: { title: a2.title, desc: a2.desc, cost: a2.cost },
      evening: { title: a3.title, desc: a3.desc, cost: a3.cost },
      hotel: `Boutique Hotel in ${destination} Central ($$$)`,
      food: `Local Cuisine Tasting ($$)`,
      budget: perDay
    });
  }
  return days;
}

function saveActiveTrip() {
  if (!activeTrip) {
    showToast('Generate an itinerary first!', 'error');
    return;
  }
  showToast(`📌 "${activeTrip.destination} Voyage" saved to your trips!`, 'success');
  // Update saved trips count
  const statEl = document.querySelector('.dash-stat-grid .stat-value');
  if (statEl) {
    const current = parseInt(statEl.textContent) || 3;
    statEl.textContent = current + 1;
  }
}

function exportPDF() {
  showToast('📄 Preparing PDF... (printing window)', 'info');
  setTimeout(() => window.print(), 600);
}

function shareTrip() {
  const text = activeTrip ? `Check out my ${activeTrip.destination} trip on VoyageAI!` : 'Check out VoyageAI!';
  if (navigator.share) {
    navigator.share({ title: 'VoyageAI Trip', text, url: window.location.href });
  } else {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToast('🔗 Link copied to clipboard!', 'success');
    });
  }
}

function capitalizeFirst(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

window.triggerHeroPlan = triggerHeroPlan;
window.quickSearchHero = quickSearchHero;
window.quickSearchForm = quickSearchForm;
window.generateAITrip = generateAITrip;
window.saveActiveTrip = saveActiveTrip;
window.exportPDF = exportPDF;
window.shareTrip = shareTrip;
