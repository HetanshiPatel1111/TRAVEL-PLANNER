// VoyageAI - Packing Assistant Module

let packingItems = [];
let customItems = [];

function initPacking() {
  regeneratePackingList();
}

function regeneratePackingList() {
  const season = document.getElementById('pack-season')?.value || 'winter';
  const style = document.getElementById('pack-style')?.value || 'adventure';

  const seasonItems = mockPackingChecklists.seasons[season] || [];
  const styleItems = mockPackingChecklists.styles[style] || [];

  // Common essential items
  const essentials = [
    'Valid Passport & Copies',
    'Travel Insurance Documents',
    'Credit Card + Emergency Cash',
    'Phone Charger & Universal Adapter',
    'Medications & First Aid'
  ];

  packingItems = [
    { category: '🌍 Essential Documents', items: essentials.map(i => ({ name: i, packed: false })) },
    { category: `🌦 ${capitalize(season)} Gear`, items: seasonItems.map(i => ({ name: i, packed: false })) },
    { category: `🎒 ${capitalize(style)} Kit`, items: styleItems.map(i => ({ name: i, packed: false })) }
  ];

  if (customItems.length > 0) {
    packingItems.push({
      category: '⭐ My Custom Items',
      items: customItems.map(i => ({ name: i, packed: false }))
    });
  }

  renderPackingList();
}

function addCustomPackingItem() {
  const input = document.getElementById('pack-custom-input');
  const val = input ? input.value.trim() : '';
  if (!val) {
    showToast('Please type an item name first.', 'error');
    return;
  }
  customItems.push(val);
  input.value = '';
  regeneratePackingList();
  showToast(`✅ "${val}" added to your packing list!`, 'success');
}

function renderPackingList() {
  const container = document.getElementById('packing-categories');
  if (!container) return;

  container.innerHTML = '';

  packingItems.forEach((cat, catIdx) => {
    const section = document.createElement('div');
    section.className = 'packing-category';

    const header = document.createElement('div');
    header.className = 'packing-category-header';
    header.textContent = cat.category;
    section.appendChild(header);

    const list = document.createElement('div');
    list.className = 'packing-item-list';

    cat.items.forEach((item, itemIdx) => {
      const row = document.createElement('label');
      row.className = `packing-item${item.packed ? ' checked' : ''}`;
      row.innerHTML = `
        <input type="checkbox" ${item.packed ? 'checked' : ''} 
          onchange="togglePackingItem(${catIdx}, ${itemIdx}, this.checked)">
        ${item.name}
      `;
      list.appendChild(row);
    });

    section.appendChild(list);
    container.appendChild(section);
  });

  updatePackingProgress();
}

function togglePackingItem(catIdx, itemIdx, checked) {
  if (packingItems[catIdx] && packingItems[catIdx].items[itemIdx]) {
    packingItems[catIdx].items[itemIdx].packed = checked;
    updatePackingProgress();

    // Apply visual
    const labels = document.querySelectorAll(`.packing-category:nth-child(${catIdx + 1}) .packing-item`);
    if (labels[itemIdx]) {
      labels[itemIdx].classList.toggle('checked', checked);
    }
  }
}

function updatePackingProgress() {
  const allItems = packingItems.flatMap(c => c.items);
  const total = allItems.length;
  const packed = allItems.filter(i => i.packed).length;

  const indicator = document.getElementById('packing-progress-indicator');
  if (indicator) {
    indicator.textContent = `${packed} / ${total} Packed`;
    if (packed === total && total > 0) {
      indicator.style.color = 'var(--emerald-green)';
    } else {
      indicator.style.color = '';
    }
  }

  if (packed === total && total > 0) {
    showToast('🎉 All items packed! Ready to go!', 'success');
  }
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

window.initPacking = initPacking;
window.regeneratePackingList = regeneratePackingList;
window.addCustomPackingItem = addCustomPackingItem;
window.togglePackingItem = togglePackingItem;
