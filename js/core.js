/* ============================================================
   PETROSMART — core.js  (FIXED v3)
   Shared utilities: sidebar, theme, HTTP, toast, modal, fmt
   CRITICAL FIX: Properly handle station_id as INTEGER
   ============================================================ */

/* ── Get current logged-in user ── */
function getCurrentUser() {
    try { 
        const user = JSON.parse(localStorage.getItem('petroleumUser') || 'null');
        // Validate user object has required fields
        if (user && !user.id) {
            console.error('User missing ID:', user);
            return null;
        }
        return user;
    }
    catch { return null; }
}

/* ── Auth guard ── */
function requireAuth() {
    const user = getCurrentUser();
    if (!user || !user.id) {
        window.location.href = 'Home.html';
        return null;
    }
    return user;
}

/* ── Sidebar ── */
function renderSidebar(activePage) {
    const links = [
        { href: 'dashboard.html', icon: '📊', label: 'Dashboard' },
        { href: 'purchases.html', icon: '🛒', label: 'Purchases' },
        { href: 'sales.html',     icon: '💹', label: 'Sales Entry' },
        { href: 'stock.html',     icon: '🗄️', label: 'Stock Management' },
        { href: 'reports.html',   icon: '📋', label: 'Reports' },
    ];

    const navItems = links.map(l => {
        const active = activePage === l.href ? ' active' : '';
        return `<a class="nav-item${active}" href="${l.href}">
      <span class="nav-icon">${l.icon}</span> ${l.label}
    </a>`;
    }).join('');

    const user    = getCurrentUser() || {};
    const initial = (user.station_name || user.name || 'U').charAt(0).toUpperCase();
    const userName = user.station_name || user.name || 'User';
    const station  = user.station || 'Station';

    return `
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="sidebar-logo-row">
          <div class="sidebar-logo-icon">⛽</div>
          <div>
            <div class="sidebar-logo-name">PetroSmart</div>
            <div class="sidebar-logo-sub">Management Suite</div>
          </div>
        </div>
        <div class="sidebar-station">
          <div class="station-dot"></div>
          <div>
            <div class="station-name">${station}</div>
            <div class="station-status">Live · Active</div>
          </div>
        </div>
      </div>

      <div class="nav-section">Navigation</div>
      ${navItems}

      <div class="sidebar-footer">
        <div class="sidebar-user">
          <div class="user-info">
            <div class="user-avatar">${initial}</div>
            <div class="user-name">${userName}</div>
          </div>
          <button class="theme-btn" id="themeToggleBtn" onclick="ThemeManager.toggle()" title="Toggle theme">🌙</button>
        </div>
        <button class="btn-logout" onclick="ThemeManager.logout()">
          <span>⎋</span> Logout
        </button>
      </div>
    </aside>

    <div id="toast-container"></div>
  `;
}

/* ── Theme Manager ── */
const ThemeManager = {
    init() {
        const saved = localStorage.getItem('petroTheme') || 'dark';
        document.documentElement.setAttribute('data-theme', saved);
        this._updateIcon();
    },
    toggle() {
        const current = document.documentElement.getAttribute('data-theme');
        const next    = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('petroTheme', next);
        this._updateIcon();
    },
    _updateIcon() {
        const btn = document.getElementById('themeToggleBtn');
        if (!btn) return;
        btn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '🌙' : '☀️';
    },
    logout() {
        if (confirm('Log out of PetroSmart?')) {
            localStorage.removeItem('petroleumUser');
            window.location.href = 'Home.html';
        }
    }
};

/* ── Modal ── */
const Modal = {
    open(id)  { const el = document.getElementById(id); if (el) { el.style.display = 'flex'; el.classList.add('open'); } },
    close(id) { const el = document.getElementById(id); if (el) { el.style.display = 'none';  el.classList.remove('open'); } }
};

document.addEventListener('click', e => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.style.display = 'none';
        e.target.classList.remove('open');
    }
});

/* ── Toast ── */
const Toast = {
    show(msg, type = 'info', duration = 4000) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const icons = { success: '✅', error: '❌', info: 'ℹ️', warn: '⚠️' };
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${msg}</span>`;
        container.appendChild(el);
        setTimeout(() => {
            el.style.opacity   = '0';
            el.style.transform = 'translateX(20px)';
            el.style.transition = 'all .3s';
            setTimeout(() => el.remove(), 300);
        }, duration);
    }
};

/* ══════════════════════════════════════════════════════════
   HTTP helpers
   CRITICAL FIX: Ensure station_id is sent as INTEGER, not string
   ══════════════════════════════════════════════════════════ */
const Http = {
    /* Append station_id to a URL */
    _url(path) {
        const user = getCurrentUser();
        if (!user || !user.id) {
            console.error('No valid user for request to', path);
            return path;
        }
        // CRITICAL: Ensure station_id is parsed as integer
        const stationId = parseInt(user.id, 10);
        if (isNaN(stationId)) {
            console.error('Invalid station_id:', user.id);
            return path;
        }
        const sep = path.includes('?') ? '&' : '?';
        return `${path}${sep}station_id=${stationId}`;
    },

    async get(path) {
        const url = this._url(path);
        try {
            const res = await fetch(url);
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                const msg = data.error || data.detail || `HTTP ${res.status}`;
                Toast.show(`Load failed: ${msg}`, 'error');
                throw new Error(msg);
            }
            return data;
        } catch (err) {
            if (!err.message.startsWith('Load failed')) {
                console.error('GET', url, err);
                Toast.show(`Network error loading data`, 'error');
            }
            throw err;
        }
    },

    async post(path, body) {
        try {
            // CRITICAL FIX: Always inject station_id into body as INTEGER
            const user = getCurrentUser();
            if (!user || !user.id) {
                Toast.show('Not authenticated', 'error');
                throw new Error('Not authenticated');
            }
            
            // Ensure station_id is integer
            const stationId = parseInt(user.id, 10);
            if (isNaN(stationId)) {
                Toast.show('Invalid user ID', 'error');
                throw new Error('Invalid user ID');
            }
            
            // Merge body with station_id
            const requestBody = {
                ...body,
                station_id: stationId  // Always override with correct integer ID
            };
            
            console.log('POST to', path, 'body:', requestBody);  // Debug log
            
            const res  = await fetch(path, {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify(requestBody)
            });
            
            const data = await res.json().catch(() => ({}));
            
            if (!res.ok) {
                const msg = data.error || data.detail || `HTTP ${res.status}`;
                console.error('POST', path, 'server error:', msg, data);
                Toast.show(msg, 'error');
                throw new Error(msg);
            }
            return data;
        } catch (err) {
            if (!err.message.includes('authenticated') && !err.message.includes('Invalid')) {
                console.error('POST', path, err);
                Toast.show(err.message || 'Request failed', 'error');
            }
            throw err;
        }
    },

    async del(path) {
        const url = this._url(path);
        try {
            const res  = await fetch(url, { method: 'DELETE' });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                const msg = data.error || `HTTP ${res.status}`;
                Toast.show(`Delete failed: ${msg}`, 'error');
                throw new Error(msg);
            }
            return data;
        } catch (err) {
            if (!err.message.startsWith('Delete failed')) {
                console.error('DELETE', url, err);
                Toast.show('Delete request failed', 'error');
            }
            throw err;
        }
    }
};

/* ── Formatters ── */
const fmt = {
    num(val, decimals = 2) {
        const n = parseFloat(val) || 0;
        return n.toLocaleString('en-IN', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
    },
    short(val) {
        const n = parseFloat(val) || 0;
        if (n >= 1e7) return '₹' + (n / 1e7).toFixed(2) + ' Cr';
        if (n >= 1e5) return '₹' + (n / 1e5).toFixed(2) + ' L';
        if (n >= 1e3) return '₹' + (n / 1e3).toFixed(1) + 'K';
        return '₹' + n.toFixed(2);
    },
    currency(val) {
        const n = parseFloat(val) || 0;
        return '₹' + n.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    },
    date(str) {
        if (!str) return '—';
        try {
            return new Date(str + 'T00:00:00').toLocaleDateString('en-IN', {
                day: '2-digit', month: 'short', year: 'numeric'
            });
        } catch { return str; }
    }
};