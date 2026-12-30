/* Yum Yum Wagon — Tibetan-First Printed Menu, Live Status, Motion & WhatsApp Pickup Order */

const CATEGORIES = [
  { id: 'tibetan', label: 'Tibetan' },
  { id: 'waffle', label: 'Waffles' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'kulhad', label: 'Kulhad Pizza' },
  { id: 'pasta', label: 'Pasta' },
  { id: 'tacos', label: 'Tacos' },
  { id: 'chinese', label: 'Chinese Starter' },
  { id: 'burger', label: 'Burgers' },
  { id: 'fries', label: 'Fries' },
  { id: 'fried', label: 'Fried Chicken & Fish' },
  { id: 'drinks', label: 'Beverages' },
];

const CATEGORY_NOTES = {
  tibetan: 'Steamed, crisp fried & cheesy bowls',
  waffle: 'Baked golden to order',
  pizza: 'Small (4 pcs) or Large (8 pcs) · Cheese Burst +₹49 / +₹89',
  kulhad: 'Baked bubbly in clay cups',
  pasta: 'White, red & mixed sauces',
  tacos: 'Crispy shells loaded fresh',
  chinese: 'Wok-tossed starters & wings',
  burger: 'Extra cheese slice +₹19',
  fries: 'Tossed hot to order',
  fried: 'Chicken bites & fish fingers',
  drinks: 'Chilled mocktails',
};

const MENU_ITEMS = [
  // Tibetan (5)
  { id: 'tb-steam', cat: 'tibetan', name: 'Steam Wonton', price: 99, diet: 'nonveg', deal99: true },
  { id: 'tb-fry', cat: 'tibetan', name: 'Fry Wonton', price: 99, diet: 'nonveg', deal99: true },
  { id: 'tb-spicy', cat: 'tibetan', name: 'Spicy Fry / Steam Wonton', price: 109, diet: 'nonveg', note: 'Chili-garlic glaze' },
  { id: 'tb-cheesy', cat: 'tibetan', name: 'Cheesy Fry Wonton', price: 119, diet: 'nonveg', note: 'Topped with melted cheese' },
  { id: 'tb-thukpa', cat: 'tibetan', name: 'Thukpa', price: 139, diet: 'nonveg', note: 'Hot noodle soup' },

  // Waffle (9)
  { id: 'wf-dark', cat: 'waffle', name: 'Dark Chocolate Waffle', price: 99, diet: 'veg', deal99: true },
  { id: 'wf-milk', cat: 'waffle', name: 'Milk Chocolate Waffle', price: 99, diet: 'veg', deal99: true },
  { id: 'wf-honey', cat: 'waffle', name: 'Honey Butter Waffle', price: 99, diet: 'veg', deal99: true },
  { id: 'wf-triple', cat: 'waffle', name: 'Triple Chocolate Waffle', price: 119, diet: 'veg' },
  { id: 'wf-java', cat: 'waffle', name: 'Java Loaded Chip Waffle', price: 139, diet: 'veg' },
  { id: 'wf-nutty', cat: 'waffle', name: 'Nutty Nutella Waffle', price: 149, diet: 'veg', note: 'Roasted nuts & Nutella' },
  { id: 'wf-kitkat', cat: 'waffle', name: 'Kit Kat Waffle', price: 149, diet: 'veg' },
  { id: 'wf-blue', cat: 'waffle', name: 'Blueberry Waffle', price: 159, diet: 'veg' },
  { id: 'wf-loaded', cat: 'waffle', name: 'Loaded Nutty Nutella Waffle', price: 179, diet: 'veg', note: 'Double Nutella & extra nuts' },

  // Pizza (7)
  { id: 'pz-marg', cat: 'pizza', name: 'Margherita Pizza', price: 99, largePrice: 189, diet: 'veg', deal99: true },
  { id: 'pz-corn', cat: 'pizza', name: 'Cheese Corn Pizza', price: 139, largePrice: 229, diet: 'veg' },
  { id: 'pz-paneer', cat: 'pizza', name: 'Peppy Paneer Pizza', price: 159, largePrice: 249, diet: 'veg' },
  { id: 'pz-chk', cat: 'pizza', name: 'Chicken Cheese Pizza', price: 169, largePrice: 259, diet: 'nonveg' },
  { id: 'pz-peri', cat: 'pizza', name: 'Peri Peri Chicken Pizza', price: 179, largePrice: 269, diet: 'nonveg' },
  { id: 'pz-bbq', cat: 'pizza', name: 'Barbeque Chicken Pizza', price: 179, largePrice: 269, diet: 'nonveg' },
  { id: 'pz-special', cat: 'pizza', name: 'Yum Yum Special Pizza', price: 189, largePrice: 299, diet: 'nonveg', note: 'House loaded signature' },

  // Kulhad Pizza (4)
  { id: 'kp-veg', cat: 'kulhad', name: 'Veg Lover Kulhad', price: 99, diet: 'veg', deal99: true },
  { id: 'kp-paneer', cat: 'kulhad', name: 'Peppy Paneer Kulhad', price: 119, diet: 'veg' },
  { id: 'kp-peri', cat: 'kulhad', name: 'Peri Peri Chicken Kulhad', price: 139, diet: 'nonveg' },
  { id: 'kp-special', cat: 'kulhad', name: 'Yum Yum Special Kulhad', price: 159, diet: 'nonveg' },

  // Pasta (6)
  { id: 'ps-vw', cat: 'pasta', name: 'Veg Creamy White Sauce Pasta', price: 99, diet: 'veg', deal99: true },
  { id: 'ps-vr', cat: 'pasta', name: 'Veg Creamy Red Sauce Pasta', price: 99, diet: 'veg', deal99: true },
  { id: 'ps-vm', cat: 'pasta', name: 'Veg Creamy Mixed Sauce Pasta', price: 109, diet: 'veg' },
  { id: 'ps-cw', cat: 'pasta', name: 'Chicken Cheese White Sauce Pasta', price: 119, diet: 'nonveg' },
  { id: 'ps-cr', cat: 'pasta', name: 'Chicken Cheese Red Sauce Pasta', price: 119, diet: 'nonveg' },
  { id: 'ps-cm', cat: 'pasta', name: 'Chicken Cheese Mixed Sauce Pasta', price: 129, diet: 'nonveg' },

  // Tacos (5)
  { id: 'tc-veg', cat: 'tacos', name: 'Supreme Veg Tacos', price: 99, diet: 'veg', deal99: true },
  { id: 'tc-paneer', cat: 'tacos', name: 'Fiery Paneer Tacos', price: 119, diet: 'veg' },
  { id: 'tc-chk', cat: 'tacos', name: 'Chicken Supreme Tacos', price: 129, diet: 'nonveg' },
  { id: 'tc-fchk', cat: 'tacos', name: 'Fiery Chicken Tacos', price: 139, diet: 'nonveg' },
  { id: 'tc-special', cat: 'tacos', name: 'Yum Yum Special Tacos', price: 149, diet: 'nonveg' },

  // Chinese Starter (9)
  { id: 'ch-corn', cat: 'chinese', name: 'American Corn', price: 99, diet: 'veg', deal99: true },
  { id: 'ch-baby', cat: 'chinese', name: 'Crispy Chilli Baby Corn', price: 109, diet: 'veg' },
  { id: 'ch-mush', cat: 'chinese', name: 'Chilli Mushroom', price: 129, diet: 'veg' },
  { id: 'ch-pan', cat: 'chinese', name: 'Chilli Paneer (8 pcs)', price: 149, diet: 'veg' },
  { id: 'ch-bbq', cat: 'chinese', name: 'Barbeque Wings', price: 149, diet: 'nonveg' },
  { id: 'ch-drums', cat: 'chinese', name: 'Drums of Heaven', price: 159, diet: 'nonveg' },
  { id: 'ch-chk', cat: 'chinese', name: 'Chilli Chicken', price: 179, diet: 'nonveg' },
  { id: 'ch-dragon', cat: 'chinese', name: 'Dragon Chicken', price: 189, diet: 'nonveg' },
  { id: 'ch-thread', cat: 'chinese', name: 'Thread Chicken with Chips', price: 219, diet: 'nonveg' },

  // Burgers (4)
  { id: 'bg-patty', cat: 'burger', name: 'Chicken Patty Burger', price: 99, diet: 'nonveg', deal99: true },
  { id: 'bg-grill', cat: 'burger', name: 'Chicken Grilled Burger', price: 119, diet: 'nonveg' },
  { id: 'bg-zinger', cat: 'burger', name: 'Chicken Zinger Burger', price: 129, diet: 'nonveg' },
  { id: 'bg-tossed', cat: 'burger', name: 'Spicy Tossed Burger', price: 129, diet: 'nonveg' },

  // Fries (4)
  { id: 'fr-plain', cat: 'fries', name: 'Plain Fries', price: 69, diet: 'veg' },
  { id: 'fr-masala', cat: 'fries', name: 'Masala Fries', price: 79, diet: 'veg' },
  { id: 'fr-peri', cat: 'fries', name: 'Peri Peri Fries', price: 79, diet: 'veg' },
  { id: 'fr-cheesy', cat: 'fries', name: 'Cheesy Fries', price: 89, diet: 'veg' },

  // Fried Chicken / Fish (8)
  { id: 'fc-pop', cat: 'fried', name: 'Chicken Popcorn', price: 99, diet: 'nonveg', deal99: true },
  { id: 'fc-strips', cat: 'fried', name: 'Chicken Strips', price: 119, diet: 'nonveg' },
  { id: 'fc-pstrips', cat: 'fried', name: 'Peri Peri Strips', price: 129, diet: 'nonveg' },
  { id: 'fc-wings', cat: 'fried', name: 'Chicken Wings', price: 149, diet: 'nonveg' },
  { id: 'fc-finger', cat: 'fried', name: 'Fish Finger (5 pcs)', price: 179, diet: 'nonveg' },
  { id: 'fc-cfish', cat: 'fried', name: 'Chilli Fish', price: 189, diet: 'nonveg' },
  { id: 'fc-garlic', cat: 'fried', name: 'Hot Garlic Fish', price: 199, diet: 'nonveg' },
  { id: 'fc-fchips', cat: 'fried', name: 'Fish & Chips', price: 219, diet: 'nonveg' },

  // Beverages (3)
  { id: 'dr-mojito', cat: 'drinks', name: 'Virgin Mojito', price: 69, diet: 'veg' },
  { id: 'dr-lime', cat: 'drinks', name: 'Fresh Lime Mocktail', price: 69, diet: 'veg' },
  { id: 'dr-blue', cat: 'drinks', name: 'Blue Lagoon', price: 69, diet: 'veg' },
];

const STORAGE_KEY = 'yyw_tray_v1';
const state = {
  cat: 'tibetan', // Default to first category tab (matches real truck menu board)
  diet: 'all',
  query: '',
  pizzaSizes: {},
  tray: loadTray(),
};

function loadTray() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveTray() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tray));
  } catch {
    // ignore storage errors
  }
}

function formatINR(n) {
  return `₹${Number(n).toLocaleString('en-IN')}`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);
}

function getItemById(id) {
  return MENU_ITEMS.find((m) => m.id === id);
}

function getCatLabel(catId) {
  return CATEGORIES.find((c) => c.id === catId)?.label || catId;
}

function trayKey(id, variant) {
  return variant ? `${id}__${variant}` : id;
}

function bumpTrayButton() {
  const btn = document.getElementById('open-tray-btn');
  if (!btn) return;
  btn.classList.remove('is-bumping');
  void btn.offsetWidth;
  btn.classList.add('is-bumping');
}

function popElement(el) {
  if (!el) return;
  el.classList.remove('is-pop');
  void el.offsetWidth;
  el.classList.add('is-pop');
}

function addToTray(item, variant = '', triggerBtn = null) {
  const isLarge = variant === 'Large (8 pcs)';
  const price = isLarge && item.largePrice ? item.largePrice : item.price;
  const label = variant ? `${item.name} · ${variant}` : item.name;
  const key = trayKey(item.id, variant);
  if (state.tray[key]) {
    state.tray[key].qty += 1;
  } else {
    state.tray[key] = { id: item.id, variant, name: label, price, qty: 1 };
  }
  saveTray();
  popElement(triggerBtn);
  bumpTrayButton();
  updateTrayUI();
  renderSteals();
  renderMenu();
  showToast(`Added ${item.name}`);
}

function changeQty(key, delta) {
  if (!state.tray[key]) return;
  state.tray[key].qty += delta;
  if (state.tray[key].qty <= 0) delete state.tray[key];
  saveTray();
  if (delta > 0) bumpTrayButton();
  updateTrayUI();
  renderSteals();
  renderMenu();
}

function getTrayTotals() {
  const entries = Object.entries(state.tray);
  let count = 0;
  let total = 0;
  for (const [, entry] of entries) {
    count += entry.qty;
    total += entry.qty * entry.price;
  }
  return { entries, count, total };
}

function buildOrderMessage() {
  const { entries, total } = getTrayTotals();
  const note = document.getElementById('order-note')?.value.trim() || '';
  const lines = [
    'Hi Yum Yum Wagon! Pickup order (Street 106, Action Area I, New Town):',
    ...entries.map(([, e]) => `• ${e.qty}× ${e.name} — ${formatINR(e.price * e.qty)}`),
    `Estimated Total: ${formatINR(total)}`,
  ];
  if (note) lines.push(`Note: ${note}`);
  return lines.join('\n');
}

function buildWhatsAppUrl() {
  return `https://wa.me/?text=${encodeURIComponent(buildOrderMessage())}`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { el.hidden = true; }, 1900);
}

function updateOpenStatus() {
  const headerWrap = document.getElementById('header-status');
  const headerText = document.getElementById('live-status');
  const heroStrip = document.getElementById('hero-hours-strip');
  const visitWrap = document.getElementById('visit-status-wrap');
  const visitText = document.getElementById('visit-status-text');

  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = dayMap[map.weekday] ?? 0;
  const mins = (Number(map.hour) % 24) * 60 + Number(map.minute);

  document.querySelectorAll('#hours-list li').forEach((li) => {
    li.classList.toggle('is-today', Number(li.dataset.day) === day);
  });

  const isOpen = day !== 1 && mins >= 17 * 60 + 30;
  const shortStatus = isOpen
    ? 'Open now · Till 12 AM'
    : day === 1
      ? 'Closed Mon · Opens Tue 5:30 PM'
      : 'Opens today · 5:30 PM';

  if (headerWrap) headerWrap.classList.toggle('is-open', isOpen);
  if (headerText) headerText.textContent = shortStatus;
  if (heroStrip) heroStrip.classList.toggle('is-open', isOpen);
  if (visitWrap) visitWrap.classList.toggle('is-open', isOpen);
  if (visitText) visitText.textContent = shortStatus;
}

function makeStepper(key, qty, labelName) {
  const stepper = document.createElement('div');
  stepper.className = 'stepper';
  const minus = document.createElement('button');
  minus.type = 'button';
  minus.textContent = '−';
  minus.setAttribute('aria-label', `Decrease ${labelName}`);
  minus.addEventListener('click', () => changeQty(key, -1));

  const num = document.createElement('span');
  num.textContent = String(qty);

  const plus = document.createElement('button');
  plus.type = 'button';
  plus.textContent = '+';
  plus.setAttribute('aria-label', `Increase ${labelName}`);
  plus.addEventListener('click', () => changeQty(key, 1));

  stepper.append(minus, num, plus);
  return stepper;
}

function isGlobalFilterActive() {
  return state.query.trim().length > 0 || state.diet !== 'all';
}

function renderTabs() {
  const tabsEl = document.getElementById('cat-tabs');
  if (!tabsEl) return;
  const filtering = isGlobalFilterActive();
  tabsEl.innerHTML = '';

  for (const cat of CATEGORIES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    const isActive = !filtering && state.cat === cat.id;
    btn.className = `cat-tab${isActive ? ' active' : ''}${filtering ? ' dimmed' : ''}`;
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.textContent = cat.label;
    btn.addEventListener('click', () => {
      state.cat = cat.id;
      state.query = '';
      state.diet = 'all';
      const input = document.getElementById('menu-search');
      if (input) input.value = '';
      syncDietButtons();
      renderTabs();
      renderMenu();
    });
    tabsEl.appendChild(btn);
  }
}

function syncDietButtons() {
  document.querySelectorAll('.diet-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.diet === state.diet);
  });
}

function renderSteals() {
  const strip = document.getElementById('steals-grid');
  if (!strip) return;
  strip.innerHTML = '';

  for (const item of MENU_ITEMS.filter((m) => m.deal99)) {
    const variant = item.largePrice ? 'Small (4 pcs)' : '';
    const key = trayKey(item.id, variant);
    const qty = state.tray[key]?.qty || 0;

    const card = document.createElement('article');
    card.className = 'deal-card';

    const top = document.createElement('div');
    top.innerHTML = `
      <span class="deal-cat-row">
        <span class="diet-mark ${item.diet}" aria-label="${item.diet === 'veg' ? 'Vegetarian' : 'Non-vegetarian'}"></span>
        <span>${getCatLabel(item.cat)}</span>
      </span>
      <h3 class="deal-name">${item.name}</h3>
    `;

    const bottom = document.createElement('div');
    bottom.className = 'deal-bottom';
    const price = document.createElement('span');
    price.className = 'deal-price';
    price.textContent = formatINR(item.price);
    bottom.appendChild(price);

    if (qty > 0) {
      bottom.appendChild(makeStepper(key, qty, item.name));
    } else {
      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'row-add';
      add.textContent = '+ Add';
      add.addEventListener('click', (e) => addToTray(item, variant, e.currentTarget));
      bottom.appendChild(add);
    }

    card.append(top, bottom);
    strip.appendChild(card);
  }
}

function renderMenu() {
  const listEl = document.getElementById('menu-list');
  const countEl = document.getElementById('menu-result-count');
  const subEl = document.getElementById('menu-subtitle');
  if (!listEl) return;

  const q = state.query.trim().toLowerCase();
  const filtering = isGlobalFilterActive();

  let filtered;
  if (filtering) {
    // Search or Veg/Non-veg filter scans ALL 64 items only when actively used
    filtered = MENU_ITEMS.filter((item) => {
      if (state.diet !== 'all' && item.diet !== state.diet) return false;
      if (!q) return true;
      const hay = `${item.name} ${item.note || ''} ${item.cat} ${getCatLabel(item.cat)}`.toLowerCase();
      return hay.includes(q);
    });
    if (subEl) {
      if (q && state.diet !== 'all') {
        subEl.textContent = `Showing ${state.diet === 'veg' ? 'veg' : 'non-veg'} matches for “${state.query.trim()}” across all 64 dishes.`;
      } else if (q) {
        subEl.textContent = `Showing matches for “${state.query.trim()}” across all 64 dishes.`;
      } else {
        subEl.textContent = `Showing all ${state.diet === 'veg' ? 'veg' : 'non-veg'} dishes across the menu.`;
      }
    }
  } else {
    // Default single-category printed view (Tibetan — 5 items)
    filtered = MENU_ITEMS.filter((item) => item.cat === state.cat);
    if (subEl) subEl.textContent = 'Pick a category, or search / filter diet across all 64 dishes.';
  }

  if (countEl) countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;
  listEl.innerHTML = '';

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `No dishes match your current filter.`;
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-outline btn-sm';
    resetBtn.textContent = 'Back to Tibetan menu';
    resetBtn.addEventListener('click', () => {
      state.query = '';
      state.diet = 'all';
      state.cat = 'tibetan';
      const input = document.getElementById('menu-search');
      if (input) input.value = '';
      syncDietButtons();
      renderTabs();
      renderMenu();
    });
    empty.append(document.createElement('br'), resetBtn);
    listEl.appendChild(empty);
    return;
  }

  const groupTitle = filtering
    ? (q ? 'Search results' : (state.diet === 'veg' ? 'All Veg dishes' : 'All Non-veg dishes'))
    : getCatLabel(state.cat);
  const groupNote = filtering
    ? `${filtered.length} ${filtered.length === 1 ? 'dish' : 'dishes'}`
    : (CATEGORY_NOTES[state.cat] || '');

  const head = document.createElement('div');
  head.className = 'menu-group-head';
  head.innerHTML = `<h3>${escapeHtml(groupTitle)}</h3><span>${escapeHtml(groupNote)}</span>`;
  listEl.appendChild(head);

  const rows = document.createElement('div');
  rows.className = 'menu-rows';

  for (const item of filtered) {
    const isPizza = Boolean(item.largePrice);
    const sz = state.pizzaSizes[item.id] || 'S';
    const variant = isPizza ? (sz === 'L' ? 'Large (8 pcs)' : 'Small (4 pcs)') : '';
    const displayPrice = isPizza && sz === 'L' ? item.largePrice : item.price;
    const key = trayKey(item.id, variant);
    const qty = state.tray[key]?.qty || 0;

    const row = document.createElement('div');
    row.className = 'menu-row';

    const main = document.createElement('div');
    main.className = 'menu-row-main';

    const metaParts = [];
    if (filtering) metaParts.push(`<span class="menu-row-cat">${escapeHtml(getCatLabel(item.cat))}</span>`);
    if (item.note) metaParts.push(escapeHtml(item.note));

    main.innerHTML = `
      <p class="menu-row-title">
        <span class="diet-mark ${item.diet}" aria-label="${item.diet === 'veg' ? 'Vegetarian' : 'Non-vegetarian'}"></span>
        <span>${escapeHtml(item.name)}</span>
      </p>
      ${metaParts.length ? `<p class="menu-row-meta">${metaParts.join(' · ')}</p>` : ''}
    `;

    if (isPizza) {
      const sizeWrap = document.createElement('div');
      sizeWrap.className = 'size-toggle';
      ['S', 'L'].forEach((opt) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `size-btn${sz === opt ? ' active' : ''}`;
        b.textContent = opt === 'S' ? `Small ₹${item.price}` : `Large ₹${item.largePrice}`;
        b.addEventListener('click', () => {
          state.pizzaSizes[item.id] = opt;
          renderMenu();
        });
        sizeWrap.appendChild(b);
      });
      main.appendChild(sizeWrap);
    }

    const end = document.createElement('div');
    end.className = 'menu-row-end';
    const price = document.createElement('span');
    price.className = 'row-price';
    price.textContent = formatINR(displayPrice);
    end.appendChild(price);

    if (qty > 0) {
      end.appendChild(makeStepper(key, qty, item.name));
    } else {
      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'row-add';
      add.textContent = '+ Add';
      add.addEventListener('click', (e) => addToTray(item, variant, e.currentTarget));
      end.appendChild(add);
    }

    row.append(main, end);
    rows.appendChild(row);
  }

  listEl.appendChild(rows);
}

function updateTrayUI() {
  const { entries, count, total } = getTrayTotals();
  document.getElementById('tray-count').textContent = String(count);

  const bar = document.getElementById('floating-tray-bar');
  const hasItems = count > 0;
  if (bar) {
    bar.classList.toggle('is-visible', hasItems);
    bar.setAttribute('aria-hidden', hasItems ? 'false' : 'true');
    if (hasItems) bar.removeAttribute('inert');
    else bar.setAttribute('inert', '');
  }
  document.body.classList.toggle('has-tray-items', hasItems);
  document.getElementById('floating-summary').textContent = `${count} ${count === 1 ? 'item' : 'items'} • ${formatINR(total)}`;
  document.getElementById('tray-subtotal').textContent = formatINR(total);

  const waUrl = buildWhatsAppUrl();
  const floatingWa = document.getElementById('floating-wa-btn');
  const modalWa = document.getElementById('modal-wa-btn');
  if (floatingWa) floatingWa.href = waUrl;
  if (modalWa) modalWa.href = waUrl;

  const itemsWrap = document.getElementById('tray-items');
  const noteWrap = document.getElementById('tray-note-wrap');
  const footer = document.getElementById('tray-footer');
  itemsWrap.innerHTML = '';

  if (!hasItems) {
    noteWrap.hidden = true;
    footer.hidden = true;
    itemsWrap.innerHTML = `<div class="tray-empty">No items added yet. Tap <strong>+ Add</strong> next to any dish on the menu.</div>`;
    return;
  }

  noteWrap.hidden = false;
  footer.hidden = false;

  for (const [key, entry] of entries) {
    const row = document.createElement('div');
    row.className = 'tray-row';
    row.innerHTML = `
      <div>
        <strong>${escapeHtml(entry.name)}</strong>
        <span>${formatINR(entry.price)} × ${entry.qty} = ${formatINR(entry.price * entry.qty)}</span>
      </div>
    `;
    row.appendChild(makeStepper(key, entry.qty, entry.name));
    itemsWrap.appendChild(row);
  }
}

function initPopularCarouselDots() {
  const track = document.getElementById('popular-track');
  const dotsWrap = document.getElementById('popular-dots');
  if (!track || !dotsWrap) return;

  const slides = Array.from(track.children);
  const dots = slides.map((slide, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'carousel-dot';
    btn.setAttribute('aria-label', `Show ${slide.dataset.markerLabel || `dish ${idx + 1}`}`);
    btn.setAttribute('aria-current', idx === 0 ? 'true' : 'false');
    btn.addEventListener('click', () => {
      const targetLeft = slide.offsetLeft - track.offsetLeft;
      track.scrollTo({ left: targetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      dots.forEach((d, i) => d.setAttribute('aria-current', i === idx ? 'true' : 'false'));
    });
    dotsWrap.appendChild(btn);
    return btn;
  });

  let rafId = 0;
  track.addEventListener('scroll', () => {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      const trackLeft = track.scrollLeft;
      let nearestIdx = 0;
      let minDist = Infinity;
      slides.forEach((slide, idx) => {
        const dist = Math.abs((slide.offsetLeft - track.offsetLeft) - trackLeft);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = idx;
        }
      });
      dots.forEach((d, i) => d.setAttribute('aria-current', i === nearestIdx ? 'true' : 'false'));
    });
  }, { passive: true });
}

function initCardTilt() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    let rafId = 0;
    card.addEventListener('pointermove', (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(px * 5.5).toFixed(2)}deg`);
        card.style.setProperty('--ty', '-3px');
      });
    });
    card.addEventListener('pointerleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--ty', '0px');
    });
  });
}

async function copyText(text, msg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(msg);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(msg);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('footer-year').textContent = String(new Date().getFullYear());

  // Mobile nav toggle
  const menuToggle = document.getElementById('menu-toggle');
  const siteMenu = document.getElementById('site-menu');
  menuToggle?.addEventListener('click', () => {
    const open = siteMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  siteMenu?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      siteMenu.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Marquee Pause/Play control (WCAG 2.2.2)
  const tickerTrack = document.getElementById('ticker-track');
  const tickerToggle = document.getElementById('ticker-toggle');
  tickerToggle?.addEventListener('click', () => {
    const paused = tickerTrack.classList.toggle('is-paused');
    tickerToggle.classList.toggle('is-paused', paused);
    tickerToggle.setAttribute('aria-label', paused ? 'Play marquee' : 'Pause marquee');
  });

  // ₹99 strip arrow controls on desktop
  const dealsStrip = document.getElementById('steals-grid');
  document.getElementById('deals-prev')?.addEventListener('click', () => {
    dealsStrip?.scrollBy({ left: -260, behavior: 'smooth' });
  });
  document.getElementById('deals-next')?.addEventListener('click', () => {
    dealsStrip?.scrollBy({ left: 260, behavior: 'smooth' });
  });

  // Signature card quick add
  document.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const item = getItemById(btn.dataset.quickAdd);
      if (item) addToTray(item, item.largePrice ? 'Small (4 pcs)' : '', e.currentTarget);
    });
  });

  // Signature card jump to category
  document.querySelectorAll('[data-jump-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cat = btn.dataset.jumpCat;
      state.query = '';
      state.diet = 'all';
      const input = document.getElementById('menu-search');
      if (input) input.value = '';
      syncDietButtons();
      renderTabs();
      renderMenu();
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Live search across all 64 dishes
  document.getElementById('menu-search')?.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderTabs();
    renderMenu();
  });

  // Veg / Non-veg filter across all 64 dishes when active
  document.querySelectorAll('.diet-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.diet = btn.dataset.diet;
      syncDietButtons();
      renderTabs();
      renderMenu();
    });
  });

  // Order note updates WhatsApp URLs live
  document.getElementById('order-note')?.addEventListener('input', () => {
    const waUrl = buildWhatsAppUrl();
    const floatingWa = document.getElementById('floating-wa-btn');
    const modalWa = document.getElementById('modal-wa-btn');
    if (floatingWa) floatingWa.href = waUrl;
    if (modalWa) modalWa.href = waUrl;
  });

  // Copy address
  document.getElementById('copy-address-btn')?.addEventListener('click', () => {
    const addr = document.getElementById('truck-address').textContent.trim().replace(/\s+/g, ' ');
    copyText(addr, 'Address copied');
  });

  // Dialogs
  const trayDialog = document.getElementById('tray-dialog');
  const cateringDialog = document.getElementById('catering-dialog');
  document.getElementById('open-tray-btn')?.addEventListener('click', () => trayDialog?.showModal());
  document.getElementById('floating-open-btn')?.addEventListener('click', () => trayDialog?.showModal());
  document.getElementById('open-catering-btn')?.addEventListener('click', () => cateringDialog?.showModal());

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => document.getElementById(btn.dataset.closeDialog)?.close());
  });
  [trayDialog, cateringDialog].forEach((dlg) => {
    dlg?.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  });

  document.getElementById('clear-tray-btn')?.addEventListener('click', () => {
    state.tray = {};
    saveTray();
    updateTrayUI();
    renderSteals();
    renderMenu();
    showToast('Order list cleared');
  });

  document.getElementById('copy-order-btn')?.addEventListener('click', () => {
    copyText(buildOrderMessage(), 'Order list copied');
  });

  document.getElementById('catering-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cat-name').value.trim();
    const phone = document.getElementById('cat-phone').value.trim();
    const guests = document.getElementById('cat-guests').value.trim();
    const date = document.getElementById('cat-date').value.trim();
    const items = document.getElementById('cat-items').value.trim();
    const summary = `Hi Yum Yum Wagon! Bulk/Event Inquiry:\nName: ${name}\nPhone: ${phone}\nPeople: ${guests}\nDate/Area: ${date}${items ? `\nDishes: ${items}` : ''}`;
    const waHref = `https://wa.me/?text=${encodeURIComponent(summary)}`;
    const res = document.getElementById('catering-result');
    res.hidden = false;
    res.innerHTML = `Inquiry ready—send on WhatsApp or DM <strong>@yum_yum_wagon__</strong>.<br/><div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.6rem"><button type="button" class="btn btn-sm btn-outline" id="copy-inq-btn">Copy summary</button><a class="btn btn-sm btn-whatsapp" target="_blank" rel="noopener noreferrer" href="${waHref}">Send on WhatsApp</a></div>`;
    document.getElementById('copy-inq-btn')?.addEventListener('click', () => copyText(summary, 'Summary copied'));
  });

  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);
  renderTabs();
  renderSteals();
  renderMenu();
  updateTrayUI();
  initPopularCarouselDots();
  initCardTilt();
});
