const express = require('express');
const cors = require('cors');
const pool = require('./db');
const { spawn } = require('child_process');
const path = require('path');

// ── ML paths (relative to project root) ──
const ML_SCRIPT = path.join(__dirname, 'ml', 'scripts', 'predict.py');
const ML_DIR    = path.join(__dirname, 'ml');
const XGB_MODEL = path.join(__dirname, 'ml', 'models', 'xgb_model.pkl'); // XGBoost model

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ═══════════════════════════════════════════════════════════
//  AUTO-MIGRATE — runs on every server start
//  Adds missing columns so old schemas work without manual SQL
// ═══════════════════════════════════════════════════════════
async function migrate() {
    const run = async (sql, label) => {
        try { await pool.query(sql); console.log(`  ✅ ${label}`); }
        catch (e) { console.log(`  ⚠️  skip ${label}: ${e.message}`); }
    };

    console.log('\n🔧 Running DB migrations...');

    await run(`
        CREATE TABLE IF NOT EXISTS users (
            id           SERIAL PRIMARY KEY,
            station_name VARCHAR(200) NOT NULL,
            email        VARCHAR(200) UNIQUE NOT NULL,
            password     VARCHAR(200) NOT NULL
        )`, 'create users');

    await run(`
        CREATE TABLE IF NOT EXISTS purchases (
            id            SERIAL PRIMARY KEY,
            purchase_date DATE          NOT NULL DEFAULT CURRENT_DATE,
            fuel_type     VARCHAR(10)   NOT NULL,
            quantity      NUMERIC(12,3) NOT NULL DEFAULT 0,
            unit_price    NUMERIC(10,2) NOT NULL DEFAULT 0,
            total_cost    NUMERIC(15,2) NOT NULL DEFAULT 0,
            station_id    INT           NOT NULL,
            notes         TEXT
        )`, 'create purchases');

    await run(`
        CREATE TABLE IF NOT EXISTS sales (
            id              SERIAL PRIMARY KEY,
            sale_date       DATE          NOT NULL DEFAULT CURRENT_DATE,
            fuel_type       VARCHAR(10)   NOT NULL,
            nozzle_point    VARCHAR(200),
            opening_reading NUMERIC(14,3) DEFAULT 0,
            closing_reading NUMERIC(14,3) DEFAULT 0,
            testing_qty     NUMERIC(10,3) DEFAULT 0,
            net_sales       NUMERIC(14,3) DEFAULT 0,
            unit_price      NUMERIC(10,2) DEFAULT 0,
            total_value     NUMERIC(15,2) DEFAULT 0,
            station_id      INT           NOT NULL
        )`, 'create sales');

    await run(`
        CREATE TABLE IF NOT EXISTS stock (
            id            SERIAL PRIMARY KEY,
            station_id    INT           NOT NULL,
            fuel_type     VARCHAR(10)   NOT NULL,
            current_stock NUMERIC(14,3) DEFAULT 0,
            UNIQUE (station_id, fuel_type)
        )`, 'create stock');

    // Add missing columns to existing tables (safe even if they exist)
    const addCol = (tbl, col, type) =>
        run(`ALTER TABLE ${tbl} ADD COLUMN IF NOT EXISTS ${col} ${type}`, `${tbl}.${col}`);

    await addCol('purchases', 'station_id', 'INT');
    await addCol('purchases', 'notes', 'TEXT');
    await addCol('sales', 'nozzle_point', 'VARCHAR(200)');
    await addCol('sales', 'station_id', 'INT');
    await addCol('sales', 'testing_qty', 'NUMERIC(10,3) DEFAULT 0');
    await addCol('sales', 'net_sales', 'NUMERIC(14,3) DEFAULT 0');
    await addCol('sales', 'total_value', 'NUMERIC(15,2) DEFAULT 0');

    // Seed stock rows for all existing users
    await run(`
        INSERT INTO stock (station_id, fuel_type, current_stock)
        SELECT u.id, f.t, 0
        FROM users u
        CROSS JOIN (VALUES ('HSD'),('MS')) AS f(t)
        ON CONFLICT (station_id, fuel_type) DO NOTHING
    `, 'seed stock rows');

    console.log('✅ DB migration complete\n');
}

// ═══════════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════════
function getStationId(req) {
    const id = req.query.station_id || req.body?.station_id;
    return id ? parseInt(id) : null;
}

function fail(res, err, msg) {
    console.error(`\n❌ ERROR [${msg}]:`, err?.message || err);
    if (err?.stack) console.error(err.stack);
    res.status(500).json({ error: msg, detail: err?.message || String(err) });
}

// ── Root redirect ─────────────────────────────────────────
app.get('/', (req, res) => res.redirect('/Home.html'));

// ═══════════════════════════════════════════════════════════
//  AUTH
// ═══════════════════════════════════════════════════════════
app.post('/register', async (req, res) => {
    try {
        const { station_name, email, password } = req.body;
        if (!station_name || !email || !password)
            return res.status(400).json({ error: 'Missing fields' });

        const exists = await pool.query('SELECT id FROM users WHERE email=$1', [email]);
        if (exists.rows.length > 0)
            return res.status(400).json({ error: 'Email already registered' });

        const r = await pool.query(
            'INSERT INTO users (station_name,email,password) VALUES ($1,$2,$3) RETURNING id,station_name,email',
            [station_name, email, password]
        );
        const uid = r.rows[0].id;
        await pool.query(
            `INSERT INTO stock (station_id,fuel_type,current_stock) VALUES ($1,'HSD',0),($1,'MS',0)
             ON CONFLICT (station_id,fuel_type) DO NOTHING`, [uid]);

        res.status(201).json({ message: 'Registration successful', user: r.rows[0] });
    } catch (e) { fail(res, e, 'Registration failed'); }
});

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ error: 'Missing email or password' });

        const r = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
        if (!r.rows.length || r.rows[0].password !== password)
            return res.status(401).json({ error: 'Invalid credentials' });

        const u = r.rows[0];
        await pool.query(
            `INSERT INTO stock (station_id,fuel_type,current_stock) VALUES ($1,'HSD',0),($1,'MS',0)
             ON CONFLICT (station_id,fuel_type) DO NOTHING`, [u.id]);

        res.json({
            message: 'Login successful',
            user: { id: u.id, station_name: u.station_name, email: u.email }
        });
    } catch (e) { fail(res, e, 'Login failed'); }
});

// ═══════════════════════════════════════════════════════════
//  PURCHASES
// ═══════════════════════════════════════════════════════════
async function queryPurchases(station_id, filters) {
    const { month, fuel_type, from_date, to_date } = filters || {};
    const params = [station_id];
    let w = 'WHERE p.station_id=$1';
    let i = 2;

    if (month) { w += ` AND TO_CHAR(p.purchase_date,'YYYY-MM')=$${i++}`; params.push(month); }
    if (fuel_type) { w += ` AND p.fuel_type=$${i++}`; params.push(fuel_type); }
    if (from_date) { w += ` AND p.purchase_date>=$${i++}`; params.push(from_date); }
    if (to_date) { w += ` AND p.purchase_date<=$${i++}`; params.push(to_date); }

    const r = await pool.query(`
        SELECT p.*, u.station_name,
               TO_CHAR(p.purchase_date,'YYYY-MM-DD') AS date
        FROM purchases p
        LEFT JOIN users u ON u.id=p.station_id
        ${w}
        ORDER BY p.purchase_date DESC`, params);

    const rows = r.rows;
    const sum = {
        hsd_qty: rows.filter(x => x.fuel_type === 'HSD').reduce((a, b) => a + parseFloat(b.quantity || 0), 0),
        ms_qty: rows.filter(x => x.fuel_type === 'MS').reduce((a, b) => a + parseFloat(b.quantity || 0), 0),
        hsd_cost: rows.filter(x => x.fuel_type === 'HSD').reduce((a, b) => a + parseFloat(b.total_cost || 0), 0),
        ms_cost: rows.filter(x => x.fuel_type === 'MS').reduce((a, b) => a + parseFloat(b.total_cost || 0), 0),
        total_cost: rows.reduce((a, b) => a + parseFloat(b.total_cost || 0), 0)
    };
    return { purchases: rows, summary: sum };
}

app.get('/purchases', async (req, res) => {
    try {
        const station_id = getStationId(req);
        if (!station_id) return res.status(400).json({ error: 'station_id required' });
        res.json(await queryPurchases(station_id, req.query));
    } catch (e) { fail(res, e, 'Failed to fetch purchases'); }
});

app.get('/api/purchases', async (req, res) => {
    try {
        const station_id = getStationId(req);
        if (!station_id) return res.status(400).json({ error: 'station_id required' });
        const { purchases } = await queryPurchases(station_id, req.query);
        res.json(purchases);
    } catch (e) { fail(res, e, 'Failed to fetch purchases'); }
});

// In your route handlers, ensure station_id is parsed as integer
// In your POST /purchases route (around line 222)
app.post('/purchases', async (req, res) => {
    try {
        // CRITICAL FIX: Accept both 'date' and 'purchase_date' from frontend
        const purchase_date = req.body.purchase_date || req.body.date;
        const { fuel_type, quantity, unit_price, notes } = req.body;

        // Parse station_id as integer
        const station_id = parseInt(req.body.station_id, 10);
        if (isNaN(station_id)) {
            return res.status(400).json({ error: 'Invalid station_id' });
        }

        // Validate required fields
        if (!purchase_date) {
            return res.status(400).json({ error: 'Purchase date is required' });
        }
        if (!fuel_type || !quantity || !unit_price) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const total_cost = parseFloat(quantity) * parseFloat(unit_price);

        const result = await pool.query(
            `INSERT INTO purchases (purchase_date, fuel_type, quantity, unit_price, total_cost, station_id, notes) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [purchase_date, fuel_type, quantity, unit_price, total_cost, station_id, notes || '']
        );

        res.json({
            success: true,
            purchase: result.rows[0],
            message: 'Purchase saved successfully'
        });
        await pool.query(`
  INSERT INTO stock (station_id, fuel_type, current_stock)
  VALUES ($1, $2, $3)
  ON CONFLICT (station_id, fuel_type)
  DO UPDATE SET current_stock = stock.current_stock + $3
`, [station_id, fuel_type, quantity]);

    } catch (err) {
        console.error('Purchase error:', err);
        res.status(500).json({ error: err.message });
    }
});

// Similar fix for stock adjustment endpoint (around line 474)
app.post('/stock/adjust', async (req, res) => {
    try {
        const { fuel_type, quantity, station_id } = req.body;

        // CRITICAL: Parse station_id as integer
        const sid = parseInt(station_id, 10);
        if (isNaN(sid)) {
            return res.status(400).json({ error: 'Invalid station_id' });
        }

        // Verify user exists
        const userCheck = await pool.query('SELECT id FROM users WHERE id = $1', [sid]);
        if (userCheck.rows.length === 0) {
            return res.status(400).json({ error: 'User not found' });
        }

        // Upsert stock record
        const result = await pool.query(`
            INSERT INTO stock (station_id, fuel_type, current_stock) 
            VALUES ($1, $2, $3)
            ON CONFLICT (station_id, fuel_type) 
            DO UPDATE SET current_stock = EXCLUDED.current_stock
            RETURNING *
        `, [sid, fuel_type, quantity]);

        res.json(result.rows[0]);
    } catch (err) {
        console.error('Stock adjust error:', err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/purchases', async (req, res) => {
    try {
        const b = req.body;
        const station_id = b.station_id;
        const pdate = b.date || b.purchase_date;
        const fuel_type = (b.fuel_type || '').toUpperCase();
        const quantity = parseFloat(b.quantity) || 0;
        const unit_price = parseFloat(b.unit_price) || 0;
        const notes = b.supplier || b.notes || null;
        const total_cost = parseFloat((quantity * unit_price).toFixed(2));

        if (!station_id || !pdate || !fuel_type || quantity <= 0 || unit_price <= 0)
            return res.status(400).json({ error: 'Missing or invalid fields' });

        const r = await pool.query(
            `INSERT INTO purchases
             (purchase_date, fuel_type, quantity, unit_price, total_cost, station_id, notes)
             VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
            [pdate, fuel_type, quantity, unit_price, total_cost, station_id, notes]
        );
        await pool.query(
            `INSERT INTO stock (station_id, fuel_type, current_stock) VALUES ($1,$2,$3)
             ON CONFLICT (station_id, fuel_type)
             DO UPDATE SET current_stock = stock.current_stock + $3`,
            [station_id, fuel_type, quantity]
        );
        res.status(201).json(r.rows[0]);
    } catch (e) { fail(res, e, 'Failed to save purchase'); }
});

app.delete('/purchases/:id', async (req, res) => {
    try {
        const r = await pool.query('SELECT * FROM purchases WHERE id=$1', [req.params.id]);
        if (r.rows.length) {
            const { station_id, fuel_type, quantity } = r.rows[0];
            await pool.query(
                `UPDATE stock SET current_stock = GREATEST(0, current_stock - $1)
                 WHERE station_id=$2 AND fuel_type=$3`,
                [quantity, station_id, fuel_type]
            );
            await pool.query('DELETE FROM purchases WHERE id=$1', [req.params.id]);
        }
        res.json({ success: true });
    } catch (e) { fail(res, e, 'Failed to delete purchase'); }
});

app.delete('/api/purchases/:id', async (req, res) => {
    try {
        const r = await pool.query('SELECT * FROM purchases WHERE id=$1', [req.params.id]);
        if (r.rows.length) {
            const { station_id, fuel_type, quantity } = r.rows[0];
            await pool.query(
                `UPDATE stock SET current_stock = GREATEST(0, current_stock - $1)
                 WHERE station_id=$2 AND fuel_type=$3`,
                [quantity, station_id, fuel_type]
            );
            await pool.query('DELETE FROM purchases WHERE id=$1', [req.params.id]);
        }
        res.json({ success: true });
    } catch (e) { fail(res, e, 'Failed to delete purchase'); }
});

// ═══════════════════════════════════════════════════════════
//  SALES
// ═══════════════════════════════════════════════════════════
async function querySales(station_id, filters) {
    const { month, fuel_type, from_date, to_date } = filters || {};
    const params = [station_id];
    let w = 'WHERE s.station_id=$1';
    let i = 2;

    if (month) { w += ` AND TO_CHAR(s.sale_date,'YYYY-MM')=$${i++}`; params.push(month); }
    if (fuel_type) { w += ` AND s.fuel_type=$${i++}`; params.push(fuel_type); }
    if (from_date) { w += ` AND s.sale_date>=$${i++}`; params.push(from_date); }
    if (to_date) { w += ` AND s.sale_date<=$${i++}`; params.push(to_date); }

    const r = await pool.query(`
        SELECT s.*, u.station_name,
               TO_CHAR(s.sale_date,'YYYY-MM-DD') AS date
        FROM sales s
        LEFT JOIN users u ON u.id=s.station_id
        ${w}
        ORDER BY s.sale_date DESC`, params);

    const rows = r.rows;
    const sum = {
        hsd_volume: rows.filter(x => x.fuel_type === 'HSD').reduce((a, b) => a + parseFloat(b.net_sales || 0), 0),
        ms_volume: rows.filter(x => x.fuel_type === 'MS').reduce((a, b) => a + parseFloat(b.net_sales || 0), 0),
        hsd_revenue: rows.filter(x => x.fuel_type === 'HSD').reduce((a, b) => a + parseFloat(b.total_value || 0), 0),
        ms_revenue: rows.filter(x => x.fuel_type === 'MS').reduce((a, b) => a + parseFloat(b.total_value || 0), 0),
        total_revenue: rows.reduce((a, b) => a + parseFloat(b.total_value || 0), 0)
    };
    return { sales: rows, summary: sum };
}

app.get('/sales', async (req, res) => {
    try {
        const station_id = getStationId(req);
        if (!station_id) return res.status(400).json({ error: 'station_id required' });
        res.json(await querySales(station_id, req.query));
    } catch (e) { fail(res, e, 'Failed to fetch sales'); }
});

app.get('/api/sales', async (req, res) => {
    try {
        const station_id = getStationId(req);
        if (!station_id) return res.status(400).json({ error: 'station_id required' });
        const { sales } = await querySales(station_id, req.query);
        res.json(sales);
    } catch (e) { fail(res, e, 'Failed to fetch sales'); }
});

app.post('/sales', async (req, res) => {
    try {
        const b = req.body;
        const station_id = b.station_id;
        const sdate = b.date || b.sale_date;
        const fuel_type = (b.fuel_type || '').toUpperCase();
        const nozzle = b.nozzle_point || null;
        const opening = parseFloat(b.opening_reading) || 0;
        const closing = parseFloat(b.closing_reading) || 0;
        const testing = parseFloat(b.testing_qty) || 0;
        const unit_price = parseFloat(b.unit_price) || 0;

        console.log('📥 POST /sales:', JSON.stringify(b));

        if (!station_id) return res.status(400).json({ error: 'station_id required' });
        if (!sdate) return res.status(400).json({ error: 'date required' });
        if (!fuel_type) return res.status(400).json({ error: 'fuel_type required' });
        if (closing <= opening) return res.status(400).json({ error: 'Closing must be greater than opening' });
        if (unit_price <= 0) return res.status(400).json({ error: 'unit_price must be > 0' });

        const net_sales = parseFloat(Math.max(0, closing - opening - testing).toFixed(3));
        const total_value = parseFloat((net_sales * unit_price).toFixed(2));

        const r = await pool.query(
            `INSERT INTO sales
             (sale_date, fuel_type, nozzle_point, opening_reading, closing_reading,
              testing_qty, net_sales, unit_price, total_value, station_id)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
             RETURNING *, TO_CHAR(sale_date,'YYYY-MM-DD') AS date`,
            [sdate, fuel_type, nozzle, opening, closing, testing,
                net_sales, unit_price, total_value, station_id]
        );

        await pool.query(
            `UPDATE stock SET current_stock = GREATEST(0, current_stock - $1)
             WHERE station_id=$2 AND fuel_type=$3`,
            [net_sales, station_id, fuel_type]
        );

        console.log(`  ✅ Sale saved: ${fuel_type} ${net_sales}L → stock -${net_sales}`);
        res.status(201).json(r.rows[0]);
    } catch (e) { fail(res, e, 'Failed to save sale'); }
});

app.post('/api/sales', async (req, res) => {
    try {
        const b = req.body;
        const station_id = b.station_id;
        const sdate = b.sale_date || b.date;
        const fuel_type = (b.fuel_type || '').toUpperCase();
        const opening = parseFloat(b.opening_reading) || 0;
        const closing = parseFloat(b.closing_reading) || 0;
        const testing = parseFloat(b.testing_qty) || 0;
        const unit_price = parseFloat(b.unit_price) || 0;

        if (!station_id || !sdate || !fuel_type || closing <= opening || unit_price <= 0)
            return res.status(400).json({ error: 'Missing or invalid fields' });

        const net_sales = parseFloat(Math.max(0, closing - opening - testing).toFixed(3));
        const total_value = parseFloat((net_sales * unit_price).toFixed(2));

        const r = await pool.query(
            `INSERT INTO sales
             (sale_date, fuel_type, opening_reading, closing_reading,
              testing_qty, net_sales, unit_price, total_value, station_id)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
            [sdate, fuel_type, opening, closing, testing, net_sales, unit_price, total_value, station_id]
        );
        await pool.query(
            `UPDATE stock SET current_stock = GREATEST(0, current_stock - $1)
             WHERE station_id=$2 AND fuel_type=$3`,
            [net_sales, station_id, fuel_type]
        );
        res.status(201).json(r.rows[0]);
    } catch (e) { fail(res, e, 'Failed to save sale'); }
});

app.delete('/sales/:id', async (req, res) => {
    try {
        const r = await pool.query('SELECT * FROM sales WHERE id=$1', [req.params.id]);
        if (r.rows.length) {
            const { station_id, fuel_type, net_sales } = r.rows[0];
            await pool.query(
                `UPDATE stock SET current_stock = current_stock + $1
                 WHERE station_id=$2 AND fuel_type=$3`,
                [net_sales, station_id, fuel_type]
            );
            await pool.query('DELETE FROM sales WHERE id=$1', [req.params.id]);
        }
        res.json({ success: true });
    } catch (e) { fail(res, e, 'Failed to delete sale'); }
});

app.delete('/api/sales/:id', async (req, res) => {
    try {
        const r = await pool.query('SELECT * FROM sales WHERE id=$1', [req.params.id]);
        if (r.rows.length) {
            const { station_id, fuel_type, net_sales } = r.rows[0];
            await pool.query(
                `UPDATE stock SET current_stock = current_stock + $1
                 WHERE station_id=$2 AND fuel_type=$3`,
                [net_sales, station_id, fuel_type]
            );
            await pool.query('DELETE FROM sales WHERE id=$1', [req.params.id]);
        }
        res.json({ success: true });
    } catch (e) { fail(res, e, 'Failed to delete sale'); }
});

// ═══════════════════════════════════════════════════════════
//  STOCK
// ═══════════════════════════════════════════════════════════
app.get('/stock', async (req, res) => {
    try {
        const station_id = getStationId(req);
        if (!station_id) return res.status(400).json({ error: 'station_id required' });

        await pool.query(
            `INSERT INTO stock (station_id,fuel_type,current_stock)
             VALUES ($1,'HSD',0),($1,'MS',0)
             ON CONFLICT (station_id,fuel_type) DO NOTHING`, [station_id]
        );

        const r = await pool.query(
            'SELECT * FROM stock WHERE station_id=$1 ORDER BY fuel_type', [station_id]);
        res.json({ stock: r.rows });
    } catch (e) { fail(res, e, 'Failed to fetch stock'); }
});

app.get('/api/stock', async (req, res) => {
    try {
        const station_id = getStationId(req);
        if (!station_id) return res.status(400).json({ error: 'station_id required' });
        const r = await pool.query(
            'SELECT * FROM stock WHERE station_id=$1 ORDER BY fuel_type', [station_id]);
        res.json(r.rows);
    } catch (e) { fail(res, e, 'Failed to fetch stock'); }
});

app.post('/stock/adjust', async (req, res) => {
    try {
        const b = req.body;
        const station_id = b.station_id;
        const fuel_type = (b.fuel_type || '').toUpperCase();
        const quantity = parseFloat(b.quantity);

        console.log('📥 POST /stock/adjust:', JSON.stringify(b));

        if (!station_id) return res.status(400).json({ error: 'station_id required' });
        if (!fuel_type) return res.status(400).json({ error: 'fuel_type required' });
        if (isNaN(quantity)) return res.status(400).json({ error: 'quantity must be a number' });

        await pool.query(
            `INSERT INTO stock (station_id, fuel_type, current_stock)
             VALUES ($1,$2,$3)
             ON CONFLICT (station_id, fuel_type)
             DO UPDATE SET current_stock = $3`,
            [station_id, fuel_type, quantity]
        );

        console.log(`  ✅ Stock adjusted: ${fuel_type} → ${quantity}L`);
        res.json({ success: true, station_id, fuel_type, current_stock: quantity });
    } catch (e) { fail(res, e, 'Failed to adjust stock'); }
});

// ═══════════════════════════════════════════════════════════
//  REPORTS
// ═══════════════════════════════════════════════════════════
app.get('/reports', async (req, res) => {
    try {
        const station_id = getStationId(req);
        if (!station_id) return res.status(400).json({ error: 'station_id required' });

        const safe = ['day', 'week', 'month', 'year'];
        const period = safe.includes(req.query.period) ? req.query.period : 'month';

        const [sT, pT, stk] = await Promise.all([
            pool.query(`
                SELECT DATE_TRUNC('${period}', sale_date)::text AS period,
                       fuel_type,
                       COALESCE(SUM(net_sales),0)   AS volume,
                       COALESCE(SUM(total_value),0) AS revenue
                FROM sales WHERE station_id=$1
                GROUP BY 1, fuel_type ORDER BY 1`, [station_id]),

            pool.query(`
                SELECT DATE_TRUNC('${period}', purchase_date)::text AS period,
                       fuel_type,
                       COALESCE(SUM(quantity),0)   AS volume,
                       COALESCE(SUM(total_cost),0) AS cost
                FROM purchases WHERE station_id=$1
                GROUP BY 1, fuel_type ORDER BY 1`, [station_id]),

            pool.query(
                'SELECT * FROM stock WHERE station_id=$1 ORDER BY fuel_type', [station_id])
        ]);

        const totalRev = sT.rows.reduce((a, b) => a + parseFloat(b.revenue || 0), 0);
        const totalCst = pT.rows.reduce((a, b) => a + parseFloat(b.cost || 0), 0);
        const totalVol = sT.rows.reduce((a, b) => a + parseFloat(b.volume || 0), 0);

        res.json({
            sales_trends: sT.rows,
            purchase_trends: pT.rows,
            stock: stk.rows,
            kpi: {
                total_revenue: totalRev,
                total_purchase_cost: totalCst,
                gross_margin: totalRev - totalCst,
                total_volume: totalVol
            }
        });
    } catch (e) { fail(res, e, 'Failed to generate reports'); }
});

// ═══════════════════════════════════════════════════════════
//  PREDICT  —  Gradient Boosting model via Python child_process
// ═══════════════════════════════════════════════════════════

/**
 * Runs ml/scripts/predict.py (XGBoost) and returns parsed JSON.
 * @param {string} pumpName  — exact mixed-case name from meta.pkl
 * @param {string} date      — YYYY-MM-DD
 * @param {number} days      — forecast horizon
 */
function runXGBModel(pumpName, date, days) {
    return new Promise((resolve, reject) => {
        const args = [
            ML_SCRIPT,
            '--date', date,
            '--days', String(days),
            '--pump', pumpName
        ];

        console.log(`🤖 Spawning XGBoost model: python ${args.join(' ')}`);

        const py = spawn('py', args, {
            cwd: ML_DIR,
            env: { ...process.env }
        });

        let stdout = '';
        let stderr = '';

        py.stdout.on('data', d => { stdout += d.toString(); });
        py.stderr.on('data', d => { stderr += d.toString(); });

        py.on('close', code => {
            if (stderr) console.log(`[predict.py stderr]\n${stderr}`);
            if (code !== 0) {
                return reject(new Error(`predict.py exited with code ${code}: ${stderr}`));
            }
            try {
                // predict.py may print debug lines before the JSON — find the last valid JSON line
                const lines = stdout.trim().split('\n');
                const jsonLine = lines.filter(l => l.trimStart().startsWith('{')).pop();
                if (!jsonLine) throw new Error('No JSON output from predict.py');
                resolve(JSON.parse(jsonLine));
            } catch (e) {
                reject(new Error(`Failed to parse predict.py output: ${e.message}\nRaw stdout: ${stdout}`));
            }
        });

        py.on('error', err => reject(new Error(`Failed to spawn python: ${err.message}`)));
    });
}

/**
 * Normalise a DB station_name to the canonical pump name stored in meta.pkl.
 * DB stores names in ALL CAPS (e.g. "GARUDA FILLING STATION");
 * meta.pkl has title-case names (e.g. "Garuda Filling Station").
 * We match case-insensitively so both formats work.
 *
 * DB emails → station names:
 *   garudapump@gmail.com    → GARUDA FILLING STATION → Garuda Filling Station
 *   shrirampump@gmail.com   → SHRI RAM FILLING STATION → Shri Ram Filling Station
 */
const KNOWN_PUMPS = ['Garuda Filling Station', 'Shri Ram Filling Station'];

function canonicalisePump(stationName) {
    if (!stationName) return null;
    const lower = stationName.toLowerCase();
    return KNOWN_PUMPS.find(p => p.toLowerCase() === lower) || null;
}

app.get('/predict', async (req, res) => {
    try {
        const station_id = getStationId(req);
        if (!station_id) return res.status(400).json({ error: 'station_id required' });

        // Fetch station name from DB
        const uRow = await pool.query('SELECT station_name FROM users WHERE id=$1', [station_id]);
        if (!uRow.rows.length) return res.status(404).json({ error: 'Station not found' });

        const dbName = uRow.rows[0].station_name;          // e.g. "GARUDA FILLING STATION"
        const pumpName = canonicalisePump(dbName);            // → "Garuda Filling Station"

        if (!pumpName) {
            return res.status(400).json({
                error: `Station "${dbName}" not found in ML model. Known stations: ${KNOWN_PUMPS.join(', ')}`
            });
        }

        // Allow caller to pass a custom start date; default to today
        const forecastDate = req.query.start_date || new Date().toISOString().slice(0, 10);
        const days = parseInt(req.query.days) || 7;

        // Run XGBoost model
        const gbResult = await runXGBModel(pumpName, forecastDate, days);

        if (!gbResult.success) {
            return res.status(500).json({ error: gbResult.error || 'Model error' });
        }

        // gbResult.predictions = { "Garuda Filling Station": { HSD: [...], MS: [...] } }
        const pumpPred = gbResult.predictions[pumpName] || {};

        // Build unified response shape that the frontend already understands
        // forecast_7day for each fuel type
        const buildForecast = (fuelList) =>
            (fuelList || []).map((d, i) => ({
                day: i + 1,
                date: d.date,
                day_label: d.day,
                predicted_sales: d.predicted
            }));

        const hsd_forecast = buildForecast(pumpPred['HSD']);
        const ms_forecast = buildForecast(pumpPred['MS']);

        // Also provide the legacy single-fuel shape for backward-compat
        const fuel_type = (req.query.fuel_type || 'HSD').toUpperCase();
        const forecast_7day = fuel_type === 'MS' ? ms_forecast : hsd_forecast;
        const avg_daily = forecast_7day.length
            ? parseFloat((forecast_7day.reduce((a, b) => a + b.predicted_sales, 0) / forecast_7day.length).toFixed(2))
            : 0;

        res.json({
            fuel_type,
            pump_name: pumpName,
            predict_from: gbResult.predict_from,
            model_type: gbResult.model_type,
            model_mape: gbResult.model_mape,
            trained_on: gbResult.trained_on,
            avg_daily_sales: avg_daily,
            forecast_7day,
            // Full both-fuel payload for stock sufficiency check
            hsd_forecast,
            ms_forecast,
            note: `XGBoost model — MAPE ${gbResult.model_mape}% (trained ${gbResult.trained_on})`
        });

    } catch (e) { fail(res, e, 'Failed to generate forecast'); }
});

// ═══════════════════════════════════════════════════════════
//  START — migrate first, then listen
// ═══════════════════════════════════════════════════════════
migrate().then(() => {
    app.listen(PORT, () =>
        console.log(`🟢 PetroSmart → http://localhost:${PORT}\n`)
    );
}).catch(err => {
    console.error('💥 Migration failed:', err.message);
    process.exit(1);
});