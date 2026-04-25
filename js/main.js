// ============================================================
// DATASET — embedded from PetroSmart_XGBoost_Dataset_v1.xlsx
// ============================================================
const RAW_DATASET_FULL = [{ "date": "2024-04-01", "month": 4, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.64, "qty": 6030.001 }, { "date": "2024-04-02", "month": 4, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.64, "qty": 4250.956 }, { "date": "2024-04-15", "month": 4, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.64, "qty": 8546.991 }, { "date": "2024-05-01", "month": 5, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.64, "qty": 4079.91 }, { "date": "2024-06-01", "month": 6, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.64, "qty": 4957.95 }, { "date": "2024-06-01", "month": 6, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.4, "qty": 2351.33 }, { "date": "2024-07-01", "month": 7, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.64, "qty": 6228.651 }, { "date": "2024-07-01", "month": 7, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.4, "qty": 1992.92 }, { "date": "2024-08-01", "month": 8, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.64, "qty": 4062.9 }, { "date": "2024-08-01", "month": 8, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.4, "qty": 1974.03 }, { "date": "2024-09-01", "month": 9, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.64, "qty": 3549.72 }, { "date": "2024-09-01", "month": 9, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.4, "qty": 1462.78 }, { "date": "2024-10-01", "month": 10, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.64, "qty": 2735.86 }, { "date": "2024-10-01", "month": 10, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.4, "qty": 1966.72 }, { "date": "2024-10-01", "month": 10, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.64, "qty": 3156.005 }, { "date": "2024-10-01", "month": 10, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.4, "qty": 5017.0 }, { "date": "2024-11-01", "month": 11, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3676.574 }, { "date": "2024-11-01", "month": 11, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 1515.54 }, { "date": "2024-11-01", "month": 11, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2696.0 }, { "date": "2024-11-01", "month": 11, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4773.0 }, { "date": "2024-12-01", "month": 12, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2623.43 }, { "date": "2024-12-01", "month": 12, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2397.29 }, { "date": "2024-12-01", "month": 12, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3659.001 }, { "date": "2024-12-01", "month": 12, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 5719.0 }, { "date": "2025-01-01", "month": 1, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3623.88 }, { "date": "2025-01-01", "month": 1, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2186.3 }, { "date": "2025-01-01", "month": 1, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 1833.581 }, { "date": "2025-01-01", "month": 1, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 5245.0 }, { "date": "2025-02-01", "month": 2, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3773.55 }, { "date": "2025-02-01", "month": 2, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2119.38 }, { "date": "2025-02-01", "month": 2, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2889.0 }, { "date": "2025-02-01", "month": 2, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4863.0 }, { "date": "2025-03-01", "month": 3, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 4736.15 }, { "date": "2025-03-01", "month": 3, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2102.22 }, { "date": "2025-03-01", "month": 3, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3409.0 }, { "date": "2025-03-01", "month": 3, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 5380.0 }, { "date": "2025-04-01", "month": 4, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 5962.61 }, { "date": "2025-04-01", "month": 4, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2128.54 }, { "date": "2025-04-01", "month": 4, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3037.001 }, { "date": "2025-04-01", "month": 4, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4241.0 }, { "date": "2025-05-01", "month": 5, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 6765.7 }, { "date": "2025-05-01", "month": 5, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2484.59 }, { "date": "2025-05-01", "month": 5, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2901.031 }, { "date": "2025-05-01", "month": 5, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4696.0 }, { "date": "2025-06-01", "month": 6, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 6777.271 }, { "date": "2025-06-01", "month": 6, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2714.33 }, { "date": "2025-06-01", "month": 6, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.78, "qty": 2221.0 }, { "date": "2025-06-01", "month": 6, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.54, "qty": 4450.0 }, { "date": "2025-07-01", "month": 7, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3261.87 }, { "date": "2025-07-01", "month": 7, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2620.73 }, { "date": "2025-07-01", "month": 7, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3104.0 }, { "date": "2025-07-01", "month": 7, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4596.0 }, { "date": "2025-08-01", "month": 8, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 4276.15 }, { "date": "2025-08-01", "month": 8, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2173.65 }, { "date": "2025-08-01", "month": 8, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3413.002 }, { "date": "2025-08-01", "month": 8, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4378.0 }, { "date": "2025-09-01", "month": 9, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 3200.863 }, { "date": "2025-09-01", "month": 9, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 1921.0 }, { "date": "2025-09-01", "month": 9, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2798.005 }, { "date": "2025-09-01", "month": 9, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4081.0 }, { "date": "2025-10-01", "month": 10, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2880.38 }, { "date": "2025-10-01", "month": 10, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2978.94 }, { "date": "2025-10-01", "month": 10, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2572.0 }, { "date": "2025-10-01", "month": 10, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 5426.0 }, { "date": "2025-11-01", "month": 11, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 5246.69 }, { "date": "2025-11-01", "month": 11, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2811.65 }, { "date": "2025-11-01", "month": 11, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2835.0 }, { "date": "2025-11-01", "month": 11, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4220.0 }, { "date": "2025-12-01", "month": 12, "pump": "Garuda Filling Station", "fuel": "HSD", "price": 95.7, "qty": 4849.246 }, { "date": "2025-12-01", "month": 12, "pump": "Garuda Filling Station", "fuel": "MS", "price": 107.46, "qty": 2828.23 }, { "date": "2025-12-01", "month": 12, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2884.0 }, { "date": "2025-12-01", "month": 12, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 3390.0 }, { "date": "2026-01-01", "month": 1, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 1824.0 }, { "date": "2026-01-01", "month": 1, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4676.0 }, { "date": "2026-02-01", "month": 2, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2310.0 }, { "date": "2026-02-01", "month": 2, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4630.0 }, { "date": "2026-03-01", "month": 3, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 2766.0 }, { "date": "2026-03-01", "month": 3, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 4152.0 }, { "date": "2026-03-25", "month": 3, "pump": "Shri Ram Filling Station", "fuel": "HSD", "price": 95.7, "qty": 14012.0 }, { "date": "2026-03-25", "month": 3, "pump": "Shri Ram Filling Station", "fuel": "MS", "price": 107.46, "qty": 9530.0 }];

// Use a mutable copy filtered by user station
let RAW_DATASET = [];

// ============================================================
// API CONFIG
// ============================================================
const API = 'http://localhost:5000';

// ============================================================
// STATE  (populated from backend, not localStorage)
// ============================================================
let purchases = [];
let salesEntries = [];
let currentEntryFuel = 'MS';
let currentUser = null;
let charts = {};
const MONTH_NAMES = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ============================================================
// UTILITIES
// ============================================================
const fmt = (n, dec = 0) => n == null ? '—' : Number(n).toLocaleString('en-IN', { maximumFractionDigits: dec, minimumFractionDigits: dec });
const fmtRs = (n) => n == null ? '—' : '₹' + fmt(n, 2);
const fmtL = (n) => n == null ? '—' : fmt(n, 2) + ' L';
function monthKey(dateStr) { return dateStr.substring(0, 7); }
function monthLabel(ym) { const [y, m] = ym.split('-'); return MONTH_NAMES[parseInt(m)] + ' ' + y; }

function populateMonthFilters() {
  const months = [...new Set(RAW_DATASET.map(r => monthKey(r.date)))].sort();
  ['globalMonth', 'p-filterMonth'].forEach(id => {
    const sel = document.getElementById(id); if (!sel) return;
    const cur = sel.value; while (sel.options.length > 1) sel.remove(1);
    months.forEach(m => { const opt = document.createElement('option'); opt.value = m; opt.textContent = monthLabel(m); sel.appendChild(opt); });
    if (cur) sel.value = cur;
  });
}

// ============================================================
// NAVIGATION
// ============================================================
function showPage(name, event) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  if (event && event.currentTarget) event.currentTarget.classList.add('active');
  const titles = { dashboard: 'Dashboard', purchases: 'Purchase Management', sales: 'Sales Entry', reports: 'Reports', stock: 'Stock Management' };
  const breadcrumbs = { dashboard: 'PetroSmart / Overview', purchases: 'PetroSmart / Purchases', sales: 'PetroSmart / Sales Entry', reports: 'PetroSmart / Reports', stock: 'PetroSmart / Stock' };
  document.getElementById('topbarTitle').textContent = titles[name] || name;
  document.getElementById('topbarBread').textContent = breadcrumbs[name] || '';
  if (name === 'dashboard') renderDashboard();
  if (name === 'purchases') { renderPurchases(); }
  if (name === 'sales') { renderSalesEntries(); updateSalesKPIs(); }
  if (name === 'reports') renderReports();
  if (name === 'stock') renderStock();
}

function applyGlobalFilter() {
  const activePage = document.querySelector('.page.active');
  if (!activePage) return;
  const id = activePage.id.replace('page-', '');
  if (id === 'dashboard') renderDashboard();
}

// ============================================================
// CHART HELPERS
// ============================================================
function destroyChart(id) { if (charts[id]) { charts[id].destroy(); delete charts[id]; } }
const chartDefaults = {
  plugins: { legend: { labels: { color: '#8fa4a9', font: { size: 11, family: 'Space Grotesk' } } } },
  scales: { x: { ticks: { color: '#4d6368', font: { size: 10 } }, grid: { color: 'rgba(31,45,48,0.6)' } }, y: { ticks: { color: '#4d6368', font: { size: 10 } }, grid: { color: 'rgba(31,45,48,0.6)' } } }
};

// ============================================================
// DASHBOARD
// ============================================================
function getFilteredData() {
  let data = RAW_DATASET;
  const gm = document.getElementById('globalMonth').value;
  if (gm) data = data.filter(r => r.date.startsWith(gm));
  return data;
}

function renderDashboard() {
  const data = getFilteredData();
  const hsd = data.filter(r => r.fuel === 'HSD');
  const ms = data.filter(r => r.fuel === 'MS');
  const totalQty = data.reduce((a, r) => a + r.qty, 0);
  const totalRev = hsd.reduce((a, r) => a + r.qty * r.price, 0) + ms.reduce((a, r) => a + r.qty * r.price, 0);
  const totalPurch = purchases.filter(p => p.station === currentUser?.station).reduce((a, p) => a + p.total, 0);
  const profit = totalRev - totalPurch;

  document.getElementById('d-totalQty').textContent = fmtL(totalQty);
  document.getElementById('d-totalRev').textContent = fmtRs(totalRev);
  document.getElementById('d-totalPurch').textContent = fmtRs(totalPurch);
  document.getElementById('d-profit').textContent = fmtRs(profit);
  document.getElementById('d-profitSub').textContent = profit >= 0 ? '✅ Positive margin' : '⚠️ Deficit — review costs';

  const byMonth = {};
  data.forEach(r => {
    const mk = monthKey(r.date);
    if (!byMonth[mk]) byMonth[mk] = { hsd: 0, ms: 0 };
    if (r.fuel === 'HSD') byMonth[mk].hsd += r.qty; else byMonth[mk].ms += r.qty;
  });
  const months = Object.keys(byMonth).sort();
  const labels = months.map(monthLabel);

  destroyChart('chartMonthly');
  const ctx1 = document.getElementById('chartMonthly').getContext('2d');
  charts['chartMonthly'] = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels, datasets: [
        { label: 'HSD', data: months.map(m => Math.round(byMonth[m].hsd)), backgroundColor: 'rgba(0,212,184,0.7)', borderRadius: 4, stack: 'a' },
        { label: 'MS', data: months.map(m => Math.round(byMonth[m].ms)), backgroundColor: 'rgba(245,158,11,0.7)', borderRadius: 4, stack: 'a' }
      ]
    },
    options: { ...chartDefaults, responsive: true, maintainAspectRatio: false }
  });

  destroyChart('chartFuel');
  const ctx2 = document.getElementById('chartFuel').getContext('2d');
  const hsdTotal = hsd.reduce((a, r) => a + r.qty, 0);
  const msTotal = ms.reduce((a, r) => a + r.qty, 0);
  charts['chartFuel'] = new Chart(ctx2, {
    type: 'doughnut',
    data: { labels: ['HSD (Diesel)', 'MS (Petrol)'], datasets: [{ data: [Math.round(hsdTotal), Math.round(msTotal)], backgroundColor: ['rgba(0,212,184,0.8)', 'rgba(245,158,11,0.8)'], borderWidth: 0, hoverOffset: 8 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#8fa4a9', font: { size: 11, family: 'Space Grotesk' } } } }, cutout: '65%' }
  });

  destroyChart('chartStation');
  const ctx3 = document.getElementById('chartStation').getContext('2d');
  charts['chartStation'] = new Chart(ctx3, {
    type: 'bar',
    data: { labels: [currentUser?.station?.toLowerCase().includes('garuda') ? 'Garuda' : 'Shri Ram'], datasets: [{ label: 'Sales (L)', data: [Math.round(totalQty)], backgroundColor: ['rgba(0,212,184,0.7)'], borderRadius: 6 }] },
    options: { ...chartDefaults, responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });
  document.getElementById('stationBars').innerHTML = `
    <div class="mini-bar-row"><span class="mini-bar-label">${currentUser?.station?.toLowerCase().includes('garuda') ? 'Garuda' : 'Shri Ram'}</span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:100%;background:var(--primary)"></div></div><span class="mini-bar-value">${fmtL(totalQty)}</span></div>`;

  const priceDates = [...new Set(data.map(r => r.date))].sort().slice(-60);
  const hsdPrices = priceDates.map(d => { const r = hsd.find(x => x.date === d); return r ? r.price : null; });
  const msPrices = priceDates.map(d => { const r = ms.find(x => x.date === d); return r ? r.price : null; });
  destroyChart('chartPrice');
  const ctx4 = document.getElementById('chartPrice').getContext('2d');
  charts['chartPrice'] = new Chart(ctx4, {
    type: 'line',
    data: {
      labels: priceDates.map(d => d.slice(5)), datasets: [
        { label: 'HSD ₹/L', data: hsdPrices, borderColor: 'rgba(0,212,184,0.9)', tension: 0.3, pointRadius: 0, fill: false, borderWidth: 2 },
        { label: 'MS ₹/L', data: msPrices, borderColor: 'rgba(245,158,11,0.9)', tension: 0.3, pointRadius: 0, fill: false, borderWidth: 2 }
      ]
    },
    options: { ...chartDefaults, responsive: true, maintainAspectRatio: false }
  });

  // Suggestions
  const alerts = [];
  const mArr = [...new Set(data.map(r => monthKey(r.date)))].sort();
  if (mArr.length >= 2) {
    const lM = mArr[mArr.length - 1], pM = mArr[mArr.length - 2];
    const lT = data.filter(r => monthKey(r.date) === lM).reduce((a, r) => a + r.qty, 0);
    const pT = data.filter(r => monthKey(r.date) === pM).reduce((a, r) => a + r.qty, 0);
    const pct = pT > 0 ? ((lT - pT) / pT * 100).toFixed(1) : 0;
    if (lT > pT) alerts.push({ type: 'success', icon: '📈', title: 'Sales increased this month', desc: `${monthLabel(lM)} saw ${pct}% growth vs ${monthLabel(pM)}.` });
    else alerts.push({ type: 'warn', icon: '📉', title: 'Sales declined vs last month', desc: `${monthLabel(lM)} is ${Math.abs(pct)}% below ${monthLabel(pM)}.` });
  }
  alerts.push({ type: 'info', icon: '⛽', title: 'Station: ' + (currentUser?.station || '—'), desc: `All data filtered to your assigned station. Contact admin for cross-station access.` });
  if (purchases.length === 0) alerts.push({ type: 'info', icon: '💡', title: 'Add purchases for profit tracking', desc: 'Log purchase entries to enable profit margin and inventory calculations.' });
  const lastDate = data.map(r => r.date).sort().pop();
  if (lastDate) alerts.push({ type: 'info', icon: '🗓️', title: 'Dataset current to ' + lastDate, desc: 'Historical data loaded. Use Sales Entry to record new nozzle readings.' });

  document.getElementById('alert-container').innerHTML = alerts.map(a => `
    <div class="alert-card ${a.type}"><div class="alert-icon">${a.icon}</div><div><div class="alert-title">${a.title}</div><div class="alert-desc">${a.desc}</div></div></div>`).join('');
}

// ============================================================
// PURCHASES
// ============================================================
function openAddPurchase() { document.getElementById('f-date').value = new Date().toISOString().split('T')[0]; document.getElementById('purchaseModal').classList.add('open'); }
function closePurchaseModal() { document.getElementById('purchaseModal').classList.remove('open'); }

// CRITICAL FIX: Ensure station_id is sent as integer
async function savePurchase() {
  const date = document.getElementById('f-date').value;
  const fuel = document.getElementById('f-fuel').value;
  const qty = parseFloat(document.getElementById('f-qty').value);
  const price = parseFloat(document.getElementById('f-price').value);
  const notes = document.getElementById('f-notes').value;
  
  // DEBUG: Log what we have
  console.log('Saving purchase:', { date, fuel, qty, price, notes });
  
  if (!date) {
    alert('Please select a date.'); 
    return;
  }
  if (!fuel || isNaN(qty) || isNaN(price) || qty <= 0 || price <= 0) {
    alert('Please fill all required fields.'); 
    return;
  }
  
  if (!currentUser || !currentUser.id) {
    alert('Not authenticated. Please login again.');
    window.location.href = 'Home.html';
    return;
  }
  
  const stationId = parseInt(currentUser.id, 10);
  if (isNaN(stationId)) {
    alert('Invalid user ID. Please login again.');
    return;
  }

  try {
    const response = await fetch(`${API}/purchases`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        purchase_date: date,  // Send as purchase_date
        date: date,           // Also send as date for backwards compatibility
        fuel_type: fuel,
        quantity: qty,
        unit_price: price,
        total_cost: qty * price,
        station_id: stationId,
        notes: notes || null
      })
    });
    
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP ${response.status}`);
    }
    
    closePurchaseModal();
    document.getElementById('f-qty').value = '';
    document.getElementById('f-price').value = '';
    document.getElementById('f-notes').value = '';
    await loadUserData();
    renderPurchases();
    renderDashboard();
  } catch (err) { 
    console.error('Save purchase error:', err);
    alert('Failed to save purchase: ' + err.message); 
  }
}
async function deletePurchase(id) {
  if (!confirm('Delete this purchase?')) return;
  try {
    await fetch(`${API}/purchases/${id}`, { method: 'DELETE' });
    await loadUserData();
    renderPurchases();
    renderDashboard();
  } catch (err) { alert('Failed to delete: ' + err.message); }
}
function renderPurchases() {
  const fm = document.getElementById('p-filterMonth').value, ff = document.getElementById('p-filterFrom').value,
    ft = document.getElementById('p-filterTo').value, fu = document.getElementById('p-filterFuel').value;
  let data = [...purchases];
  if (fm) data = data.filter(p => monthKey(p.date) === fm);
  if (ff) data = data.filter(p => p.date >= ff); if (ft) data = data.filter(p => p.date <= ft);
  if (fu) data = data.filter(p => p.fuel === fu);
  data.sort((a, b) => b.date.localeCompare(a.date));
  const totalQty = purchases.reduce((a, p) => a + p.qty, 0), totalCost = purchases.reduce((a, p) => a + p.total, 0);
  const sevenDaysAgo = new Date(); sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const cost7 = purchases.filter(p => new Date(p.date) >= sevenDaysAgo).reduce((a, p) => a + p.total, 0);
  const hsdVol = purchases.filter(p => p.fuel === 'HSD').reduce((a, p) => a + p.qty, 0);
  const msVol = purchases.filter(p => p.fuel === 'MS').reduce((a, p) => a + p.qty, 0);
  document.getElementById('p-totalQty').textContent = fmtL(totalQty);
  document.getElementById('p-totalCost').textContent = fmtRs(totalCost);
  document.getElementById('p-7dayCost').textContent = fmtRs(cost7);
  document.getElementById('p-split').textContent = totalQty > 0 ? Math.round(hsdVol / totalQty * 100) + '% HSD' : '—';
  document.getElementById('p-splitSub').textContent = totalQty > 0 ? `HSD: ${fmtL(hsdVol)} | MS: ${fmtL(msVol)}` : 'No purchases yet';
  const tbody = document.getElementById('purchaseTableBody');
  if (!data.length) { tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">🛒</div><div>${purchases.length === 0 ? 'No purchases logged yet. Click "+ Add Purchase" to start.' : 'No records match filters.'}</div></div></td></tr>`; return; }
  tbody.innerHTML = data.map(p => `<tr>
    <td class="mono">${p.date}</td>
    <td><span class="fuel-badge fuel-${p.fuel.toLowerCase()}">${p.fuel}</span></td>
    <td class="mono">${fmt(p.qty, 2)}</td><td class="mono">₹${fmt(p.price, 2)}</td>
    <td class="primary mono">${fmtRs(p.total)}</td>
    <td><span class="${p.station?.toLowerCase().includes('garuda') ? 'pump-garuda' : 'pump-shriram'}">${p.station?.toLowerCase().includes('garuda') ? 'Garuda' : 'Shri Ram'}</span></td>
    <td><button class="btn btn-danger btn-sm" onclick="deletePurchase(${p.id})">Delete</button></td>
  </tr>`).join('');
}
function clearPurchaseFilters() {
  ['p-filterMonth', 'p-filterFrom', 'p-filterTo', 'p-filterFuel'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  renderPurchases();
}

// ============================================================
// SALES ENTRY — NOZZLE SYSTEM
// ============================================================
function setEntryFuel(fuel) {
  currentEntryFuel = fuel;
  ['MS', 'HSD', 'XP'].forEach(f => {
    const el = document.getElementById('fsel-' + f);
    if (el) el.className = 'fuel-selector-card' + (f === fuel ? ' selected-' + (f === 'XP' ? 'premium' : f.toLowerCase()) : '');
  });
  // Auto-fill price from latest dataset record
  const latestRecord = [...RAW_DATASET].filter(r => r.fuel === (fuel === 'XP' ? 'MS' : fuel)).sort((a, b) => b.date.localeCompare(a.date))[0];
  if (latestRecord) {
    document.getElementById('entry-price').value = latestRecord.price;
    calcSales();
  }
}

function calcSales() {
  const opening = parseFloat(document.getElementById('entry-opening').value) || 0;
  const closing = parseFloat(document.getElementById('entry-closing').value) || 0;
  const testing = parseFloat(document.getElementById('entry-testing').value) || 0;
  const price = parseFloat(document.getElementById('entry-price').value) || 0;
  const gross = Math.max(0, closing - opening);
  const net = Math.max(0, gross - testing);
  const total = net * price;
  document.getElementById('calc-gross').textContent = gross.toFixed(3);
  document.getElementById('calc-sales').textContent = net.toFixed(3);
  document.getElementById('calc-total').textContent = '₹' + fmt(total, 2);
}

// CRITICAL FIX: Ensure station_id is sent as integer
async function saveSalesEntry() {
  const date = document.getElementById('entry-date').value;
  const nozzle = document.getElementById('entry-nozzle').value.trim() || 'Nozzle 1';
  const opening = parseFloat(document.getElementById('entry-opening').value);
  const closing = parseFloat(document.getElementById('entry-closing').value);
  const testing = parseFloat(document.getElementById('entry-testing').value) || 0;
  const price = parseFloat(document.getElementById('entry-price').value);

  if (!date) { alert('Please select a date.'); return; }
  if (isNaN(opening) || isNaN(closing) || opening < 0 || closing < 0) { alert('Please enter valid opening and closing readings.'); return; }
  if (closing < opening) { alert('Closing reading cannot be less than opening reading.'); return; }
  if (isNaN(price) || price <= 0) { alert('Please enter a valid price per litre.'); return; }

  // CRITICAL FIX: Validate user and get integer ID
  if (!currentUser || !currentUser.id) {
    alert('Not authenticated. Please login again.');
    window.location.href = 'Home.html';
    return;
  }
  
  const stationId = parseInt(currentUser.id, 10);
  if (isNaN(stationId)) {
    alert('Invalid user ID. Please login again.');
    return;
  }

  const gross = closing - opening;
  const net = Math.max(0, gross - testing);
  const total = net * price;

  try {
    const response = await fetch(`${API}/sales`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sale_date: date,
        fuel_type: currentEntryFuel,
        nozzle_point: nozzle,
        opening_reading: opening,
        closing_reading: closing,
        testing_qty: testing,
        net_sales: net,
        unit_price: price,
        total_value: total,
        station_id: stationId  // CRITICAL: Send as integer
      })
    });
    
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP ${response.status}`);
    }
    
    clearEntryForm();
    await loadUserData();
    renderSalesEntries();
    updateSalesKPIs();
    alert(`✅ Entry saved!\nFuel: ${currentEntryFuel} | Net Sales: ${net.toFixed(3)} L | Value: ₹${fmt(total, 2)}`);
  } catch (err) { 
    console.error('Save sales error:', err);
    alert('Failed to save entry: ' + err.message); 
  }
}

async function deleteSalesEntry(id) {
  if (!confirm('Delete this entry?')) return;
  try {
    await fetch(`${API}/sales/${id}`, { method: 'DELETE' });
    await loadUserData();
    renderSalesEntries();
    updateSalesKPIs();
  } catch (err) { alert('Failed to delete: ' + err.message); }
}

function clearEntryForm() {
  ['entry-opening', 'entry-closing', 'entry-testing', 'entry-nozzle'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  document.getElementById('calc-gross').textContent = '0.000';
  document.getElementById('calc-sales').textContent = '0.000';
  document.getElementById('calc-total').textContent = '₹0.00';
}

function clearSalesFilters() {
  ['se-filterFuel', 'se-filterFrom', 'se-filterTo'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  renderSalesEntries();
}

function updateSalesKPIs() {
  const myEntries = salesEntries.filter(e => e.station === currentUser?.station);
  const hsdEntries = myEntries.filter(e => e.fuelType === 'HSD');
  const msEntries = myEntries.filter(e => e.fuelType === 'MS');
  const hsdQty = hsdEntries.reduce((a, e) => a + e.sales, 0);
  const msQty = msEntries.reduce((a, e) => a + e.sales, 0);
  const hsdRev = hsdEntries.reduce((a, e) => a + e.total, 0);
  const msRev = msEntries.reduce((a, e) => a + e.total, 0);
  document.getElementById('se-hsdQty').textContent = fmtL(hsdQty);
  document.getElementById('se-msQty').textContent = fmtL(msQty);
  document.getElementById('se-hsdRev').textContent = fmtRs(hsdRev);
  document.getElementById('se-msRev').textContent = fmtRs(msRev);
}

function renderSalesEntries() {
  const ff = document.getElementById('se-filterFrom').value;
  const ft = document.getElementById('se-filterTo').value;
  const fu = document.getElementById('se-filterFuel').value;

  let data = salesEntries.filter(e => e.station === currentUser?.station);
  if (ff) data = data.filter(e => e.date >= ff);
  if (ft) data = data.filter(e => e.date <= ft);
  if (fu) data = data.filter(e => e.fuelType === fu);
  data.sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById('salesEntryTableBody');
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="10"><div class="empty-state"><div class="empty-icon">📊</div><div>No sales entries recorded yet. Use the form above to log nozzle readings.</div></div></td></tr>`;
    return;
  }

  const fuelColor = { HSD: 'var(--hsd)', MS: 'var(--ms)', XP: 'var(--accent)' };
  const fuelClass = { HSD: 'fuel-hsd', MS: 'fuel-ms', XP: 'fuel-ms' };
  tbody.innerHTML = data.map(e => `<tr>
    <td class="mono">${e.date}</td>
    <td style="color:var(--text2);font-size:11px;">${e.nozzle}</td>
    <td><span class="fuel-badge ${fuelClass[e.fuelType] || 'fuel-ms'}">${e.fuelType}</span></td>
    <td class="mono">${fmt(e.opening, 3)}</td>
    <td class="mono">${fmt(e.closing, 3)}</td>
    <td class="mono" style="color:var(--text3);">${fmt(e.testing, 3)}</td>
    <td class="primary mono">${fmt(e.sales, 3)}</td>
    <td class="mono">₹${fmt(e.price, 2)}</td>
    <td class="secondary mono">${fmtRs(e.total)}</td>
    <td><button class="btn btn-danger btn-sm" onclick="deleteSalesEntry(${e.id})">Delete</button></td>
  </tr>`).join('');
}

// ============================================================
// REPORTS
// ============================================================
function renderReports() {
  const data = getFilteredData();
  const months = [...new Set(data.map(r => monthKey(r.date)))].sort();
  const monthlyHSD = {}, monthlyMS = {};
  months.forEach(m => { monthlyHSD[m] = { qty: 0, rev: 0, prices: [] }; monthlyMS[m] = { qty: 0, rev: 0, prices: [] }; });
  data.forEach(r => {
    const m = monthKey(r.date);
    if (r.fuel === 'HSD') { monthlyHSD[m].qty += r.qty; monthlyHSD[m].rev += r.qty * r.price; monthlyHSD[m].prices.push(r.price); }
    else { monthlyMS[m].qty += r.qty; monthlyMS[m].rev += r.qty * r.price; monthlyMS[m].prices.push(r.price); }
  });
  destroyChart('chartMonthlyRev');
  const ctx = document.getElementById('chartMonthlyRev').getContext('2d');
  charts['chartMonthlyRev'] = new Chart(ctx, {
    type: 'line', data: {
      labels: months.map(monthLabel), datasets: [
        { label: 'HSD Revenue', data: months.map(m => Math.round(monthlyHSD[m].rev)), borderColor: 'rgba(0,212,184,0.9)', backgroundColor: 'rgba(0,212,184,0.08)', fill: true, tension: 0.4, pointRadius: 3, borderWidth: 2 },
        { label: 'MS Revenue', data: months.map(m => Math.round(monthlyMS[m].rev)), borderColor: 'rgba(245,158,11,0.9)', backgroundColor: 'rgba(245,158,11,0.08)', fill: true, tension: 0.4, pointRadius: 3, borderWidth: 2 }
      ]
    }, options: { ...chartDefaults, responsive: true, maintainAspectRatio: false }
  });
  const quarters = {};
  data.forEach(r => { const [y, m] = r.date.split('-').map(Number); const q = `Q${Math.ceil(m / 3)} ${y}`; if (!quarters[q]) quarters[q] = 0; quarters[q] += r.qty * r.price; });
  const qKeys = Object.keys(quarters).sort();
  destroyChart('chartQuarterly');
  const ctx2 = document.getElementById('chartQuarterly').getContext('2d');
  charts['chartQuarterly'] = new Chart(ctx2, { type: 'bar', data: { labels: qKeys, datasets: [{ label: 'Revenue (₹)', data: qKeys.map(k => Math.round(quarters[k])), backgroundColor: 'rgba(99,102,241,0.7)', borderRadius: 6 }] }, options: { ...chartDefaults, responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } } });
  document.getElementById('monthlyHsdBody').innerHTML = months.map(m => { const d = monthlyHSD[m]; const avgP = d.prices.length ? d.prices.reduce((a, x) => a + x, 0) / d.prices.length : 0; return `<tr><td class="mono">${monthLabel(m)}</td><td class="primary mono">${fmt(d.qty, 0)}</td><td class="secondary mono">${fmtRs(d.rev)}</td><td class="mono">₹${fmt(avgP, 2)}</td></tr>`; }).join('');
  document.getElementById('monthlyMsBody').innerHTML = months.map(m => { const d = monthlyMS[m]; const avgP = d.prices.length ? d.prices.reduce((a, x) => a + x, 0) / d.prices.length : 0; return `<tr><td class="mono">${monthLabel(m)}</td><td class="primary mono">${fmt(d.qty, 0)}</td><td class="secondary mono">${fmtRs(d.rev)}</td><td class="mono">₹${fmt(avgP, 2)}</td></tr>`; }).join('');
}

// ============================================================
// STOCK
// ============================================================
function renderStock() {
  const data = RAW_DATASET;
  const hsd = data.filter(r => r.fuel === 'HSD'), ms = data.filter(r => r.fuel === 'MS');
  const hsdSales = hsd.reduce((a, r) => a + r.qty, 0), msSales = ms.reduce((a, r) => a + r.qty, 0);
  const hsdDays = new Set(hsd.map(r => r.date)).size || 1, msDays = new Set(ms.map(r => r.date)).size || 1;
  const myPurchases = purchases.filter(p => p.station === currentUser?.station);
  const hsdPurch = myPurchases.filter(p => p.fuel === 'HSD').reduce((a, p) => a + p.qty, 0);
  const msPurch = myPurchases.filter(p => p.fuel === 'MS').reduce((a, p) => a + p.qty, 0);
  document.getElementById('st-hsd').textContent = fmtL(Math.max(0, hsdPurch - hsdSales));
  document.getElementById('st-ms').textContent = fmtL(Math.max(0, msPurch - msSales));
  document.getElementById('st-hsdAvg').textContent = fmtL(hsdSales / hsdDays);
  document.getElementById('st-msAvg').textContent = fmtL(msSales / msDays);
  const hsdAvgDay = hsdSales / hsdDays, msAvgDay = msSales / msDays;
  document.getElementById('stationStockDetails').innerHTML = `
    <div class="kv"><span class="kv-key">HSD Daily Burn Rate</span><span class="kv-val">${fmt(hsdAvgDay, 0)} L/day</span></div>
    <div class="kv"><span class="kv-key">MS Daily Burn Rate</span><span class="kv-val">${fmt(msAvgDay, 0)} L/day</span></div>
    <div class="kv"><span class="kv-key">Total HSD Sold (Historical)</span><span class="kv-val">${fmtL(hsdSales)}</span></div>
    <div class="kv"><span class="kv-key">Total MS Sold (Historical)</span><span class="kv-val">${fmtL(msSales)}</span></div>`;
  const sugg = [];
  if (myPurchases.length === 0) sugg.push('⚠️ No purchase entries — add purchases to enable balance tracking.');
  sugg.push(`💡 At current burn rate, you need ${fmt(hsdAvgDay * 30, 0)} L HSD / month.`);
  sugg.push(`💡 At current burn rate, you need ${fmt(msAvgDay * 30, 0)} L MS / month.`);
  document.getElementById('stockSuggestions').innerHTML = sugg.map(s => `<div style="padding:10px 12px;border-left:3px solid var(--primary);background:var(--surface3);border-radius:6px;margin-bottom:8px;font-size:12px;color:var(--text2);line-height:1.5;">${s}</div>`).join('');
  document.getElementById('stockTableBody').innerHTML = [
    { fu: 'HSD', sold: hsdSales, bought: hsdPurch },
    { fu: 'MS', sold: msSales, bought: msPurch }
  ].map(r => {
    const bal = r.bought - r.sold; const status = r.bought === 0 ? '⚪ No purchases' : bal < 0 ? '🔴 Deficit' : bal < r.sold * 0.1 ? '🟡 Low' : '🟢 OK'; return `<tr>
    <td><span class="${currentUser?.station?.toLowerCase().includes('garuda') ? 'pump-garuda' : 'pump-shriram'}">${currentUser?.station?.toLowerCase().includes('garuda') ? 'Garuda' : 'Shri Ram'}</span></td>
    <td><span class="fuel-badge fuel-${r.fu.toLowerCase()}">${r.fu}</span></td>
    <td class="mono">${fmtL(r.bought)}</td><td class="primary mono">${fmtL(r.sold)}</td>
    <td class="mono" style="${bal < 0 ? 'color:var(--red)' : 'color:var(--green)'}">${fmtL(Math.abs(bal))} ${bal < 0 ? 'deficit' : 'balance'}</td>
    <td>${status}</td></tr>`;
  }).join('');
}

// ============================================================
// THEME
// ============================================================
function toggleTheme() {
  const html = document.documentElement; const isLight = html.classList.contains('light');
  html.classList.toggle('light', !isLight); localStorage.setItem('petroTheme', !isLight ? 'light' : 'dark'); updateThemeBtn();
}
function updateThemeBtn() {
  const btn = document.getElementById('themeToggleBtn'); if (!btn) return;
  btn.innerHTML = document.documentElement.classList.contains('light') ? '🌙' : '☀️';
}

// ============================================================
// AUTH GUARD — EMAIL-BASED STATION FILTER
// ============================================================
function initAuth() {
  const raw = localStorage.getItem('petroleumUser');
  if (!raw) { window.location.href = 'Home.html'; return false; }
  
  try {
    currentUser = JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse user data:', e);
    window.location.href = 'Home.html';
    return false;
  }
  
  // CRITICAL FIX: Validate user has ID
  if (!currentUser || !currentUser.id) {
    console.error('User missing ID:', currentUser);
    alert('Session invalid. Please login again.');
    localStorage.removeItem('petroleumUser');
    window.location.href = 'Home.html';
    return false;
  }
  
  // Ensure ID is integer
  currentUser.id = parseInt(currentUser.id, 10);
  if (isNaN(currentUser.id)) {
    console.error('Invalid user ID:', currentUser);
    alert('Invalid session. Please login again.');
    localStorage.removeItem('petroleumUser');
    window.location.href = 'Home.html';
    return false;
  }

  const station = currentUser.station || '';

  // Filter dataset to user's station ONLY
  // Case-insensitive match: DB stores names in ALL CAPS, dataset has mixed-case
  const stationLower = station.toLowerCase();
  const filtered = RAW_DATASET_FULL.filter(r => r.pump.toLowerCase() === stationLower);
  RAW_DATASET.length = 0;
  filtered.forEach(r => RAW_DATASET.push(r));

  // Update UI — use case-insensitive check for station name
  const stationKey = station.toLowerCase();
  const isGaruda   = stationKey.includes('garuda');
  const badge = document.getElementById('stationBadge');
  if (badge) { const sn = isGaruda ? 'Garuda' : 'Shri Ram'; badge.textContent = '⛽ ' + sn; }
  const display = document.getElementById('stationDisplay');
  if (display) { const sn = isGaruda ? '⛽ Garuda Filling Station' : '⛽ Shri Ram Filling Station'; display.textContent = sn; display.style.color = isGaruda ? 'var(--garuda)' : 'var(--shriram)'; }
  const userEl = document.getElementById('dashUserName'); if (userEl) userEl.textContent = currentUser.name.split(' ')[0];
  document.getElementById('dataStatus').textContent = `✅ Station data — ${filtered.length} records`;

  // Pre-fill purchase station
  const fPump = document.getElementById('f-pump');
  if (fPump) { fPump.innerHTML = `<option value="${station}">${station}</option>`; }
  return true;
}
function logoutDashboard() { localStorage.removeItem('petroleumUser'); window.location.href = 'Home.html'; }

// ============================================================
// LOAD DATA FROM BACKEND
// ============================================================
async function loadUserData() {
  if (!currentUser || !currentUser.id) {
    console.error('Cannot load data: No valid user');
    return;
  }
  
  const sid = parseInt(currentUser.id, 10);
  if (isNaN(sid)) {
    console.error('Invalid station ID:', currentUser.id);
    return;
  }
  
  try {
    const [rawPurchases, rawSales] = await Promise.all([
      fetch(`${API}/purchases?station_id=${sid}`).then(r => r.json()),
      fetch(`${API}/sales?station_id=${sid}`).then(r => r.json())
    ]);

    // Map DB columns → JS shape that rendering functions expect
    purchases = rawPurchases.map(p => ({
      id: p.id,
      date: p.purchase_date,
      fuel: p.fuel_type,
      qty: parseFloat(p.quantity),
      price: parseFloat(p.unit_price),
      total: parseFloat(p.total_cost),
      station: currentUser.station,
      notes: p.notes || ''
    }));

    salesEntries = rawSales.map(s => ({
      id: s.id,
      date: s.sale_date,
      nozzle: s.nozzle_point || '',
      fuelType: s.fuel_type,
      opening: parseFloat(s.opening_reading),
      closing: parseFloat(s.closing_reading),
      testing: parseFloat(s.testing_qty || 0),
      sales: parseFloat(s.net_sales),
      price: parseFloat(s.unit_price),
      total: parseFloat(s.total_value),
      station: currentUser.station
    }));
  } catch (err) {
    console.error('Failed to load data from backend:', err);
  }
}

// ============================================================
// INIT
// ============================================================

async function init() {
  if (!initAuth()) return;
  updateThemeBtn();

  // Load purchases & sales from the backend first
  await loadUserData();

  const ed = document.getElementById('entry-date');
  if (ed) ed.value = new Date().toISOString().split('T')[0];

  if (typeof populateMonthFilters === 'function') populateMonthFilters();
  if (typeof setEntryFuel === 'function') setEntryFuel('MS');

  if (document.getElementById('page-dashboard')) {
    renderDashboard();
  }

  if (document.getElementById('page-purchases')) {
    renderPurchases();
    const pm = document.getElementById('purchaseModal');
    if (pm) pm.addEventListener('click', function (e) { if (e.target === this) closePurchaseModal(); });
  }

  if (document.getElementById('page-sales')) {
    renderSalesEntries();
    updateSalesKPIs();
  }

  if (document.getElementById('page-reports')) renderReports();
  if (document.getElementById('page-stock')) renderStock();
}
init();