/**
 * ZariVastra — Zero-Dependency Full-Stack E-Commerce Server
 * Serves static storefront assets + REST API for products, auth, orders, tracking & newsletter.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT) || 8765;
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

// Authoritative server-side catalog (base prices in MYR)
const CATALOG = [
  { id: 'saree-1', category: 'Sarees', title: 'Crimson Banarasi Silk Saree', price: 469, rating: 5, image: 'assets/images/saree-1.jpg', fabric: 'Pure Katan Silk with Antique Gold Zari Brocade' },
  { id: 'saree-2', category: 'Sarees', title: 'Emerald Kanjivaram Zari Saree', price: 650, rating: 5, image: 'assets/images/saree-2.jpg', fabric: 'Pure Mulberry Kanjivaram Silk & Korvai Zari' },
  { id: 'saree-3', category: 'Sarees', title: 'Blush Pastel Organza Saree', price: 279, rating: 5, image: 'assets/images/saree-3.jpg', fabric: 'Sheer Silk Organza with Pearl Scallop Edge' },
  { id: 'saree-4', category: 'Sarees', title: 'Royal Indigo Chanderi Saree', price: 359, rating: 5, image: 'assets/images/saree-4.jpg', fabric: 'Handloom Chanderi Silk-Cotton with Zari Stripes' },
  { id: 'dress-1', category: 'Indian Dresses', title: 'Marigold Gota Patti Anarkali', price: 395, rating: 5, image: 'assets/images/dress-1.jpg', fabric: 'Chanderi Silk with Gota Patti & Zari Embroidery' },
  { id: 'dress-2', category: 'Indian Dresses', title: 'Ivory & Gold Festive Lehenga', price: 780, rating: 5, image: 'assets/images/dress-2.jpg', fabric: 'Raw Silk & Embroidered Net Dupatta' },
  { id: 'dress-3', category: 'Indian Dresses', title: 'Teal Banarasi Dupatta Suit', price: 335, rating: 5, image: 'assets/images/women-4.jpg', fabric: 'Silk-Blend Kurta Set with Woven Banarasi Dupatta' },
  { id: 'dress-4', category: 'Indian Dresses', title: 'Sage Chanderi Festive Set', price: 305, rating: 5, image: 'assets/images/women-3.jpg', fabric: 'Lustrous Chanderi Silk with Subtle Metallic Threadwork' },
  { id: 'women-1', category: "Women's Ethnic", title: 'Lucknowi Chikankari Kurta Set', price: 205, rating: 5, image: 'assets/images/women-1.jpg', fabric: '100% Breathable Cotton Mulmul with Hand Chikankari' },
  { id: 'women-2', category: "Women's Ethnic", title: 'Saffron Block-Print Cotton Kurti', price: 135, rating: 5, image: 'assets/images/women-2.jpg', fabric: 'Jaipur Hand-Block Printed Pure Cotton' },
  { id: 'women-3', category: "Women's Ethnic", title: 'Sage Chanderi Co-ord Ensemble', price: 245, rating: 5, image: 'assets/images/women-3.jpg', fabric: 'Chanderi Silk-Cotton Blend with Cotton Lining' },
  { id: 'women-4', category: "Women's Ethnic", title: 'Teal Silk-Blend Straight Suit', price: 275, rating: 5, image: 'assets/images/women-4.jpg', fabric: 'Soft Silk-Blend with Contrast Zari Dupatta' },
  { id: 'night-1', category: 'Night Dresses', title: 'Jaipur Cotton Floral Nighty', price: 69, rating: 5, image: 'assets/images/night-1.jpg', fabric: '100% Breathable Jaipur Printed Cotton with Side Pocket' },
  { id: 'night-2', category: 'Night Dresses', title: 'Blush Satin Lace Night Suit', price: 115, rating: 5, image: 'assets/images/night-2.jpg', fabric: 'Silky Blush Satin-Blend with Contrast Piping' },
  { id: 'night-3', category: 'Night Dresses', title: 'Indigo Mulmul Kaftan Nightdress', price: 85, rating: 5, image: 'assets/images/night-3.jpg', fabric: 'Feather-Light Pure Cotton Mulmul with Waist Tie' },
  { id: 'night-4', category: 'Night Dresses', title: 'Ivory Embroidered Maxi Nightgown', price: 95, rating: 5, image: 'assets/images/night-4.jpg', fabric: '100% Combed Cotton Voile with Soft Yoke Embroidery' },
  { id: 'house-1', category: 'General Housewear', title: 'Saffron Everyday Cotton House Kurti', price: 55, rating: 5, image: 'assets/images/house-1.jpg', fabric: '100% Pre-Washed Soft Cambric Cotton' },
  { id: 'house-2', category: 'General Housewear', title: 'Sage Cotton Lounge Co-ord Set', price: 99, rating: 5, image: 'assets/images/house-2.jpg', fabric: 'Soft Washed Cotton-Linen Blend with Elastic Waist' },
  { id: 'house-3', category: 'General Housewear', title: 'Ivory Mulmul Daily Kurta Set', price: 89, rating: 5, image: 'assets/images/house-3.jpg', fabric: 'Pure Breathable Mulmul Cotton Kurta & Palazzo' },
  { id: 'house-4', category: 'General Housewear', title: 'Teal Daily Comfort House Suit', price: 105, rating: 5, image: 'assets/images/house-4.jpg', fabric: 'Lightweight Cotton-Blend Straight Kurta & Pant Set' },
  { id: 'jewel-1', category: 'Indian Jewellery', title: 'Royal Kundan & Pearl Choker Set', price: 259, rating: 5, image: 'assets/images/jewel-1.jpg', fabric: '22K Gold-Plated Brass with Uncut Kundan & Freshwater Pearls' },
  { id: 'jewel-2', category: 'Indian Jewellery', title: 'Temple Gold Jhumka & Kada Set', price: 195, rating: 5, image: 'assets/images/jewel-2.jpg', fabric: 'Antique Matte Gold-Plated Copper Alloy' },
  { id: 'jewel-3', category: 'Indian Jewellery', title: 'Jaipur Meenakari Chandbalis', price: 125, rating: 5, image: 'assets/images/jewel-3.jpg', fabric: 'Hand-Enameled Meenakari & Polki with Pearl Drops' },
  { id: 'jewel-4', category: 'Indian Jewellery', title: 'Oxidized Silver Afghani Set', price: 99, rating: 5, image: 'assets/images/jewel-4.jpg', fabric: 'Artisanal Oxidized German Silver with Ghungroo Bells' },
  { id: 'vacation-1', category: 'Vacation Wear', title: 'Coral Bandhani Resort Kaftan', price: 165, rating: 5, image: 'assets/images/vacation-1.jpg', fabric: 'Hand-Dyed Jaipur Bandhani Silk-Cotton with Tassel Trim' },
  { id: 'vacation-2', category: 'Vacation Wear', title: 'Sunlit Block-Print Maxi Sundress', price: 149, rating: 5, image: 'assets/images/vacation-2.jpg', fabric: '100% Breathable Hand-Block Printed Cotton Voile' },
  { id: 'vacation-3', category: 'Vacation Wear', title: 'Seafoam Schiffli Resort Co-ord', price: 189, rating: 5, image: 'assets/images/vacation-3.jpg', fabric: 'Ivory & Seafoam Schiffli Embroidered Pure Cotton' },
  { id: 'vacation-4', category: 'Vacation Wear', title: 'Tropical Chanderi Wrap Dress', price: 215, rating: 5, image: 'assets/images/vacation-4.jpg', fabric: 'Feather-Light Chanderi Silk-Cotton Blend' }
];

const PROMO_CODES = {
  ZARI30: 0.30,
  WELCOME10: 0.10
};

// In-memory session tokens mapped to user emails
const sessions = new Map();

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], orders: [], subscribers: [] }, null, 2));
  }
}

function readDb() {
  ensureDb();
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } catch {
    return { users: [], orders: [], subscribers: [] };
  }
}

function writeDb(data) {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  const [salt, key] = String(storedHash).split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derived, 'hex'));
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function getAuthEmail(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) {
    const token = auth.slice(7).trim();
    return sessions.get(token) || null;
  }
  return null;
}

function calculateShippingMYR(subtotalMYR, country, deliveryMethod) {
  if (deliveryMethod === 'pickup') return 0;
  if (deliveryMethod === 'express') return country === 'Singapore' ? 35 : 22;
  if (subtotalMYR >= 250) return 0; // Free standard shipping for MY & SG on RM 250+
  return country === 'Singapore' ? 25 : 12;
}

async function handleApi(req, res, urlObj) {
  const pathname = urlObj.pathname;

  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true, service: 'zarivastra-api' });
  }

  if (pathname === '/api/products' && req.method === 'GET') {
    const q = (urlObj.searchParams.get('q') || '').trim().toLowerCase();
    const category = urlObj.searchParams.get('category') || 'All';
    const sort = urlObj.searchParams.get('sort') || 'featured';

    let items = CATALOG.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.fabric.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (sort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);
    else if (sort === 'name-asc') items = [...items].sort((a, b) => a.title.localeCompare(b.title));

    return sendJson(res, 200, { products: items });
  }

  if (pathname === '/api/auth/register' && req.method === 'POST') {
    const body = await readBody(req);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const password = String(body.password || '');

    if (!name || !email.includes('@') || password.length < 6) {
      return sendJson(res, 400, { error: 'Valid name, email, and 6+ character password required.' });
    }

    const db = readDb();
    if (db.users.some((u) => u.email === email)) {
      return sendJson(res, 409, { error: 'An account with this email already exists. Please sign in.' });
    }

    const userRecord = {
      id: `USR-${Date.now()}`,
      name,
      email,
      phone,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString()
    };
    db.users.push(userRecord);
    writeDb(db);

    const token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, email);

    return sendJson(res, 201, {
      user: { name: userRecord.name, email: userRecord.email, phone: userRecord.phone },
      token
    });
  }

  if (pathname === '/api/auth/login' && req.method === 'POST') {
    const body = await readBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!email.includes('@') || !password) {
      return sendJson(res, 400, { error: 'Email and password are required.' });
    }

    const db = readDb();
    const user = db.users.find((u) => u.email === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return sendJson(res, 401, { error: 'Invalid email or password.' });
    }

    const token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, email);

    return sendJson(res, 200, {
      user: { name: user.name, email: user.email, phone: user.phone },
      token
    });
  }

  if (pathname === '/api/orders' && req.method === 'GET') {
    const authEmail = getAuthEmail(req);
    const queryEmail = (urlObj.searchParams.get('email') || '').trim().toLowerCase();
    const targetEmail = authEmail || queryEmail;
    if (!targetEmail) {
      return sendJson(res, 401, { error: 'Authentication required.' });
    }
    const db = readDb();
    const orders = db.orders
      .filter((o) => o.customer.email.toLowerCase() === targetEmail)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return sendJson(res, 200, { orders });
  }

  if (pathname.startsWith('/api/orders/track/') && req.method === 'GET') {
    const orderId = decodeURIComponent(pathname.replace('/api/orders/track/', '')).trim().toUpperCase();
    const db = readDb();
    const order = db.orders.find((o) => o.orderId.toUpperCase() === orderId);
    if (!order) {
      return sendJson(res, 404, { error: `No order found with ID "${orderId}".` });
    }
    return sendJson(res, 200, { order });
  }

  if (pathname === '/api/orders' && req.method === 'POST') {
    const body = await readBody(req);
    const itemsInput = Array.isArray(body.items) ? body.items : [];
    if (itemsInput.length === 0) {
      return sendJson(res, 400, { error: 'Your shopping bag is empty.' });
    }

    const verifiedItems = [];
    let subtotalMYR = 0;

    for (const rawItem of itemsInput) {
      const product = CATALOG.find((p) => p.id === rawItem.id);
      const qty = Math.max(1, Math.min(20, Number(rawItem.qty) || 1));
      if (!product) continue;
      verifiedItems.push({
        id: product.id,
        title: product.title,
        image: product.image,
        size: String(rawItem.size || 'Free Size'),
        priceMYR: product.price,
        qty
      });
      subtotalMYR += product.price * qty;
    }

    if (verifiedItems.length === 0) {
      return sendJson(res, 400, { error: 'No valid products in order.' });
    }

    const promoCode = String(body.promoCode || '').trim().toUpperCase();
    const discountRate = PROMO_CODES[promoCode] || 0;
    const discountMYR = Math.round(subtotalMYR * discountRate);

    const shippingInfo = body.shipping || {};
    const country = shippingInfo.country === 'Singapore' ? 'Singapore' : 'Malaysia';
    const deliveryMethod = shippingInfo.deliveryMethod || 'standard';
    const shippingMYR = calculateShippingMYR(subtotalMYR - discountMYR, country, deliveryMethod);
    const totalMYR = Math.max(0, subtotalMYR - discountMYR + shippingMYR);

    const db = readDb();
    const seq = 1001 + db.orders.length;
    const order = {
      orderId: `ZV-2026-${seq}`,
      status: 'Confirmed & Preparing',
      createdAt: new Date().toISOString(),
      currency: body.currency === 'SGD' ? 'SGD' : 'MYR',
      promoCode: discountRate > 0 ? promoCode : null,
      subtotalMYR,
      discountMYR,
      shippingMYR,
      totalMYR,
      items: verifiedItems,
      customer: {
        name: String(shippingInfo.name || '').trim(),
        email: String(shippingInfo.email || '').trim().toLowerCase(),
        phone: String(shippingInfo.phone || '').trim()
      },
      shipping: {
        country,
        state: String(shippingInfo.state || '').trim(),
        city: String(shippingInfo.city || '').trim(),
        postalCode: String(shippingInfo.postalCode || '').trim(),
        address: String(shippingInfo.address || '').trim(),
        deliveryMethod
      },
      paymentMethod: String(body.paymentMethod || 'FPX / PayNow')
    };

    db.orders.push(order);
    writeDb(db);
    return sendJson(res, 201, { order });
  }

  if (pathname === '/api/newsletter' && req.method === 'POST') {
    const body = await readBody(req);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    if (!name || !email.includes('@')) {
      return sendJson(res, 400, { error: 'Please provide your name and a valid email address.' });
    }

    const db = readDb();
    if (!db.subscribers.some((s) => s.email === email)) {
      db.subscribers.push({ name, email, subscribedAt: new Date().toISOString() });
      writeDb(db);
    }
    return sendJson(res, 200, { ok: true, promoCode: 'ZARI30' });
  }

  return sendJson(res, 404, { error: 'API route not found' });
}

function serveStatic(res, pathname) {
  let relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  relPath = decodeURIComponent(relPath);
  const safePath = path.normalize(path.join(ROOT_DIR, relPath));

  if (!safePath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(safePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404);
      return res.end('Not Found');
    }
    const ext = path.extname(safePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(safePath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);
    if (urlObj.pathname.startsWith('/api/')) {
      await handleApi(req, res, urlObj);
    } else {
      serveStatic(res, urlObj.pathname);
    }
  } catch (err) {
    sendJson(res, 500, { error: err.message || 'Internal Server Error' });
  }
});

ensureDb();
server.listen(PORT, HOST, () => {
  console.log(`ZariVastra E-Commerce server running at http://${HOST}:${PORT}/`);
});
