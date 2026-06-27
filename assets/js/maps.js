// VoyageAI - Leaflet Maps Module

let leafletMap = null;
let currentMarkers = [];

function initMaps() {
  // Maps init is deferred to when the maps view becomes visible
  // to avoid issues with leaflet rendering in hidden elements
}

function initLeafletMap() {
  if (leafletMap) return; // already initialized
  if (typeof L === 'undefined') return;

  const mapEl = document.getElementById('leaflet-map-element');
  if (!mapEl) return;

  leafletMap = L.map('leaflet-map-element', {
    center: [35.6762, 139.6503],
    zoom: 6,
    zoomControl: true,
    scrollWheelZoom: true
  });

  // Add tile layer (OpenStreetMap)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 18
  }).addTo(leafletMap);

  // Default pins for Japan itinerary
  plotJapanItinerary();
}

function plotJapanItinerary() {
  if (!leafletMap || !mockItineraries) return;

  clearMarkers();

  const japanDays = mockItineraries['japan']?.days || [];
  const colors = ['#FCD34D', '#60A5FA', '#A78BFA'];
  const labels = ['Morning Stop', 'Afternoon Spot', 'Evening Spot'];

  japanDays.forEach((day, idx) => {
    if (!day.coords) return;
    const color = colors[idx % 3];
    const icon = L.divIcon({
      className: '',
      html: `<div style="
        width:32px; height:32px; border-radius:50%;
        background:${color}; border:3px solid white;
        box-shadow: 0 3px 12px rgba(0,0,0,0.25);
        display:flex; align-items:center; justify-content:center;
        font-weight:800; font-size:13px; color:#1E1B4B;
      ">${day.day}</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    const marker = L.marker(day.coords, { icon }).addTo(leafletMap);
    marker.bindPopup(`
      <div style="font-family: 'Inter', sans-serif; padding:4px;">
        <strong>Day ${day.day}</strong><br>
        ${day.title}<br>
        <small style="color:#6B7280">~$${day.budget}/day</small>
      </div>
    `);
    currentMarkers.push(marker);
  });
}

function updateMap(coords, name) {
  if (!leafletMap) {
    initLeafletMap();
  }
  if (!leafletMap) return;

  clearMarkers();
  leafletMap.setView(coords, 7, { animate: true, duration: 1 });

  const icon = L.divIcon({
    className: '',
    html: `<div style="
      width:36px; height:36px; border-radius:50%;
      background: linear-gradient(135deg, #7C3AED, #2563EB);
      border:3px solid white;
      box-shadow: 0 4px 14px rgba(124,58,237,0.45);
      display:flex; align-items:center; justify-content:center;
      font-size:16px;
    ">📍</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });

  const marker = L.marker(coords, { icon }).addTo(leafletMap);
  marker.bindPopup(`<strong>${name}</strong>`).openPopup();
  currentMarkers.push(marker);

  const mapLabel = document.getElementById('map-target-dest');
  if (mapLabel) mapLabel.textContent = `Displaying: ${name}`;
}

function clearMarkers() {
  if (!leafletMap) return;
  currentMarkers.forEach(m => leafletMap.removeLayer(m));
  currentMarkers = [];
}

window.initMaps = initMaps;
window.initLeafletMap = initLeafletMap;
window.updateMap = updateMap;
