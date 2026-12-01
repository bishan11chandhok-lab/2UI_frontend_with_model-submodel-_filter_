require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const app = express();
const adminApp = express();
const FRONTEND_PORT = Number(process.env.FRONTEND_PORT || process.env.PORT) || 3000;
const ADMIN_PORT = Number(process.env.ADMIN_PORT) || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'stokes-dev-jwt-secret-change-in-prod';

const apiRouter = express.Router();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

adminApp.use(cors());
adminApp.use(express.json({ limit: '1mb' }));
adminApp.use(express.urlencoded({ extended: true }));

// --- Auth Middleware ---
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (!payload || payload.role !== 'admin') {
      return res.status(403).json({ error: 'Admin privileges required' });
    }
    req.admin = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// --- Health Check ---
apiRouter.get('/health', (req, res) => {
  res.json({
    ok: true,
    service: 'Stokes Backend',
    dbMode: db.getDbMode(),
    languages: db.SUPPORTED_LANGS,
    ports: { frontend: FRONTEND_PORT, admin: ADMIN_PORT }
  });
});

// --- Admin Authentication ---
apiRouter.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const admin = await db.getAdminByEmail(email);
    if (!admin) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const valid = await bcrypt.compare(password, admin.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const token = jwt.sign(
      { id: admin.id, email: admin.email, fullName: admin.full_name, role: admin.role },
      JWT_SECRET,
      { expiresIn: '12h' }
    );
    res.json({
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        fullName: admin.full_name,
        role: admin.role
      }
    });
  } catch (err) {
    console.error('[AUTH] Login error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

apiRouter.get('/auth/me', requireAdmin, (req, res) => {
  res.json({ admin: req.admin });
});

// --- Parts Catalog API ---
apiRouter.get('/parts', async (req, res) => {
  try {
    const { q, category, make } = req.query;
    const parts = await db.listParts({ q, category, make });
    res.json({ parts });
  } catch (err) {
    console.error('[PARTS] List error:', err);
    res.status(500).json({ error: 'Failed to load parts' });
  }
});

apiRouter.post('/parts', requireAdmin, async (req, res) => {
  try {
    const { sku, oem_number, name, category, vehicle_make, vehicle_model, year_range, stock_qty, description } = req.body || {};
    if (!sku || !oem_number || !name || !category) {
      return res.status(400).json({ error: 'SKU, OEM number, name, and category are required' });
    }
    const created = await db.createPart({
      sku: String(sku).trim(),
      oem_number: String(oem_number).trim(),
      name: String(name).trim(),
      category: String(category).trim(),
      vehicle_make: vehicle_make ? String(vehicle_make).trim() : '',
      vehicle_model: vehicle_model ? String(vehicle_model).trim() : '',
      year_range: year_range ? String(year_range).trim() : '',
      stock_qty: Number(stock_qty) || 0,
      description: description ? String(description).trim() : ''
    });
    res.status(201).json({ part: created });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'A part with that SKU already exists' });
    }
    console.error('[PARTS] Create error:', err);
    res.status(500).json({ error: 'Failed to create part' });
  }
});

apiRouter.delete('/parts/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await db.deletePart(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Part not found' });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('[PARTS] Delete error:', err);
    res.status(500).json({ error: 'Failed to delete part' });
  }
});

// --- Inquiries API ---
apiRouter.post('/inquiries', async (req, res) => {
  try {
    const { name, email, company, inquiry_type, message } = req.body || {};
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const created = await db.createInquiry({
      name: String(name).trim(),
      email: String(email).trim(),
      company: company ? String(company).trim() : '',
      inquiry_type: inquiry_type ? String(inquiry_type).trim() : 'General Inquiry',
      message: message ? String(message).trim() : ''
    });
    res.status(201).json({ inquiry: created });
  } catch (err) {
    console.error('[INQUIRIES] Create error:', err);
    res.status(500).json({ error: 'Failed to submit inquiry' });
  }
});

apiRouter.get('/inquiries', requireAdmin, async (req, res) => {
  try {
    const inquiries = await db.listInquiries();
    res.json({ inquiries });
  } catch (err) {
    console.error('[INQUIRIES] List error:', err);
    res.status(500).json({ error: 'Failed to load inquiries' });
  }
});

apiRouter.patch('/inquiries/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body || {};
    if (!['new', 'in_progress', 'resolved'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const updated = await db.updateInquiryStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    res.json({ inquiry: updated });
  } catch (err) {
    console.error('[INQUIRIES] Update error:', err);
    res.status(500).json({ error: 'Failed to update inquiry' });
  }
});

// --- Newsletter API ---
apiRouter.post('/newsletter', async (req, res) => {
  try {
    const { email, language } = req.body || {};
    if (!email || !String(email).includes('@')) {
      return res.status(400).json({ error: 'Valid email is required' });
    }
    const sub = await db.addNewsletter(email, language || 'EN');
    res.status(201).json({ subscriber: sub });
  } catch (err) {
    console.error('[NEWSLETTER] Add error:', err);
    res.status(500).json({ error: 'Failed to subscribe' });
  }
});

apiRouter.get('/newsletter', requireAdmin, async (req, res) => {
  try {
    const subscribers = await db.listNewsletter();
    res.json({ subscribers });
  } catch (err) {
    console.error('[NEWSLETTER] List error:', err);
    res.status(500).json({ error: 'Failed to load subscribers' });
  }
});

// --- 5-Language Translations API (EN, DE, FR, ES, AR) ---
apiRouter.get('/translations/:lang', async (req, res) => {
  try {
    const lang = String(req.params.lang || 'EN').toUpperCase();
    if (!db.SUPPORTED_LANGS.includes(lang)) {
      return res.status(400).json({ error: 'Only 5 languages supported: EN, DE, FR, ES, AR' });
    }
    const translations = await db.getTranslations(lang);
    res.json({ lang, translations });
  } catch (err) {
    console.error('[I18N] Get error:', err);
    res.status(500).json({ error: 'Failed to load translations' });
  }
});

apiRouter.put('/translations', requireAdmin, async (req, res) => {
  try {
    const { lang, key, value } = req.body || {};
    if (!lang || !key || typeof value !== 'string') {
      return res.status(400).json({ error: 'lang, key, and value are required' });
    }
    const row = await db.upsertTranslation(lang, key.trim(), value);
    res.json({ translation: row });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Mount shared API router on both Frontend and Admin apps
app.use('/api', apiRouter);
adminApp.use('/api', apiRouter);

// Prevent Chromium net::ERR_CACHE_OPERATION_NOT_SUPPORTED on video/media range requests
function setStaticHeaders(res, filePath) {
  if (/\.(mp4|webm|ogg|m4v)$/i.test(filePath)) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
  } else if (/\.(webp|png|jpg|jpeg|svg|css|js)$/i.test(filePath)) {
    res.setHeader('Cache-Control', 'public, max-age=3600');
  }
}

const staticOptions = {
  extensions: ['html'],
  setHeaders: setStaticHeaders
};

// Redirect /admin routes on Frontend port to the dedicated Admin port
app.get(['/admin', '/admin.html', '/admin-login', '/admin-login.html'], (req, res) => {
  const targetPath = req.path.includes('admin-login') ? '/admin-login' : '/';
  res.redirect(`http://${req.hostname}:${ADMIN_PORT}${targetPath}`);
});

// Serve public frontend static files on FRONTEND_PORT
app.use(express.static(__dirname, staticOptions));

// Admin Panel routes on ADMIN_PORT
adminApp.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin-login.html'));
});
adminApp.get(['/admin', '/admin.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});
adminApp.get(['/admin-login', '/admin-login.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'admin-login.html'));
});
adminApp.use(express.static(__dirname, staticOptions));

// Start both servers after DB initialization
db.initDatabase()
  .then(() => {
    app.listen(FRONTEND_PORT, () => {
      console.log(`Stokes Frontend server running at http://localhost:${FRONTEND_PORT} (DB mode: ${db.getDbMode()})`);
    });
    adminApp.listen(ADMIN_PORT, () => {
      console.log(`Stokes Admin Panel running at http://localhost:${ADMIN_PORT} (DB mode: ${db.getDbMode()})`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
