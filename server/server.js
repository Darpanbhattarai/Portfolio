// ============================================================
//  PORTFOLIO BACKEND SERVER
//  Darpan Bhattarai — server/server.js
//  Uses sql.js (pure JS SQLite — no native compilation needed)
// ============================================================

const express  = require('express');
const session  = require('express-session');
const bcrypt   = require('bcryptjs');
const multer   = require('multer');
const path     = require('path');
const fs       = require('fs');
const initSqlJs = require('sql.js');

const app  = express();
const PORT = 3000;

// ── PATHS ────────────────────────────────────────────────────
const ROOT    = path.join(__dirname, '..');   // f:\Portfolio\
const DB_PATH = path.join(__dirname, 'database.bin');
const UPLOADS = path.join(ROOT, 'uploads');

if (!fs.existsSync(UPLOADS)) fs.mkdirSync(UPLOADS, { recursive: true });

// ── ADMIN CREDENTIALS ────────────────────────────────────────
const ADMIN_USER      = 'darpan';
const ADMIN_PASS_PLAIN = 'admin123';           // ← change this!

// ── DATABASE SETUP ───────────────────────────────────────────
let db;

function saveDb() {
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

// Auto-save every 30 seconds
setInterval(saveDb, 30000);

async function initDb() {
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS posts (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      title      TEXT    NOT NULL,
      slug       TEXT    UNIQUE NOT NULL,
      excerpt    TEXT    DEFAULT '',
      content    TEXT    DEFAULT '',
      tag        TEXT    DEFAULT 'General',
      date       TEXT    DEFAULT '',
      published  INTEGER DEFAULT 1,
      created_at TEXT    DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS projects (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      title       TEXT NOT NULL,
      description TEXT DEFAULT '',
      tag         TEXT DEFAULT 'Project',
      tech        TEXT DEFAULT '',
      link        TEXT DEFAULT '#',
      featured    INTEGER DEFAULT 0,
      created_at  TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS gallery (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      filename   TEXT NOT NULL,
      alt        TEXT DEFAULT '',
      size       TEXT DEFAULT 'normal',
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS research (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      title      TEXT NOT NULL,
      abstract   TEXT DEFAULT '',
      type       TEXT DEFAULT 'Paper',
      year       TEXT DEFAULT '',
      tags       TEXT DEFAULT '',
      link       TEXT DEFAULT '#',
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS comments (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id    INTEGER NOT NULL,
      name       TEXT    NOT NULL,
      message    TEXT    NOT NULL,
      approved   INTEGER DEFAULT 0,
      created_at TEXT    DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS settings (
      key   TEXT PRIMARY KEY,
      value TEXT
    );
  `);

  // Store hashed admin password on first run
  const stored = queryOne('SELECT value FROM settings WHERE key = ?', ['admin_hash']);
  if (!stored) {
    const hash = bcrypt.hashSync(ADMIN_PASS_PLAIN, 10);
    db.run('INSERT INTO settings (key, value) VALUES (?, ?)', ['admin_hash', hash]);
    saveDb();
  }

  console.log('✓ Database ready');
}

// ── DB HELPERS ───────────────────────────────────────────────
function queryAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function queryOne(sql, params = []) {
  const rows = queryAll(sql, params);
  return rows[0] || null;
}

function run(sql, params = []) {
  db.run(sql, params);
  // Return last insert rowid
  const row = queryOne('SELECT last_insert_rowid() as id');
  return { lastInsertRowid: row ? row.id : null };
}

// ── SLUGIFY ──────────────────────────────────────────────────
function slugify(text) {
  return text.toString().toLowerCase()
    .replace(/\s+/g, '-').replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-').trim();
}

// ── MIDDLEWARE ───────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'db-portfolio-secret-2026',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));
app.use(express.static(ROOT));
app.use('/uploads', express.static(UPLOADS));

// ── FILE UPLOAD ──────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, UPLOADS),
  filename:    (_, file, cb) => cb(null, Date.now() + '-' + Math.round(Math.random()*1e6) + path.extname(file.originalname))
});
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_, file, cb) => cb(null, /jpeg|jpg|png|gif|webp|svg/i.test(path.extname(file.originalname)))
});

// ── AUTH MIDDLEWARE ──────────────────────────────────────────
function requireAdmin(req, res, next) {
  if (req.session && req.session.admin) return next();
  res.status(401).json({ error: 'Unauthorized' });
}

// ============================================================
//  PUBLIC API
// ============================================================

app.get('/api/posts', (req, res) => {
  res.json(queryAll('SELECT id,title,slug,excerpt,tag,date FROM posts WHERE published=1 ORDER BY id DESC'));
});

app.get('/api/posts/:id', (req, res) => {
  const post = queryOne('SELECT * FROM posts WHERE id=? AND published=1', [req.params.id]);
  if (!post) return res.status(404).json({ error: 'Not found' });
  const comments = queryAll('SELECT id,name,message,created_at FROM comments WHERE post_id=? AND approved=1 ORDER BY id ASC', [post.id]);
  res.json({ ...post, comments });
});

app.get('/api/projects', (req, res) => {
  res.json(queryAll('SELECT * FROM projects ORDER BY featured DESC, id DESC'));
});

app.get('/api/gallery', (req, res) => {
  res.json(queryAll('SELECT * FROM gallery ORDER BY id DESC'));
});

app.get('/api/research', (req, res) => {
  res.json(queryAll('SELECT * FROM research ORDER BY year DESC, id DESC'));
});

app.post('/api/comments', (req, res) => {
  const { post_id, name, message } = req.body;
  if (!post_id || !name || !message) return res.status(400).json({ error: 'Missing fields' });
  if (message.length > 1000) return res.status(400).json({ error: 'Message too long' });
  const post = queryOne('SELECT id FROM posts WHERE id=? AND published=1', [post_id]);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  run('INSERT INTO comments (post_id, name, message) VALUES (?,?,?)', [post_id, name.trim(), message.trim()]);
  saveDb();
  res.json({ success: true, message: 'Comment submitted! It will appear after approval.' });
});

// ============================================================
//  ADMIN AUTH
// ============================================================

app.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username !== ADMIN_USER) return res.status(401).json({ error: 'Invalid credentials' });
  const row = queryOne('SELECT value FROM settings WHERE key=?', ['admin_hash']);
  if (!row || !bcrypt.compareSync(password, row.value)) return res.status(401).json({ error: 'Invalid credentials' });
  req.session.admin = true;
  res.json({ success: true });
});

app.post('/admin/logout', (req, res) => { req.session.destroy(); res.json({ success: true }); });
app.get('/admin/check',   (req, res) => { res.json({ admin: !!req.session.admin }); });

// ── STATS ────────────────────────────────────────────────────
app.get('/admin/api/stats', requireAdmin, (req, res) => {
  res.json({
    posts:    queryOne('SELECT COUNT(*) as n FROM posts').n,
    projects: queryOne('SELECT COUNT(*) as n FROM projects').n,
    gallery:  queryOne('SELECT COUNT(*) as n FROM gallery').n,
    research: queryOne('SELECT COUNT(*) as n FROM research').n,
    pending:  queryOne('SELECT COUNT(*) as n FROM comments WHERE approved=0').n,
    approved: queryOne('SELECT COUNT(*) as n FROM comments WHERE approved=1').n,
  });
});

// ── POSTS CRUD ───────────────────────────────────────────────
app.get('/admin/api/posts', requireAdmin, (req, res) => {
  res.json(queryAll('SELECT * FROM posts ORDER BY id DESC'));
});

app.post('/admin/api/posts', requireAdmin, (req, res) => {
  let { title, excerpt, content, tag, date, published } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  let slug = slugify(title);
  if (queryOne('SELECT id FROM posts WHERE slug=?', [slug])) slug += '-' + Date.now();
  const info = run(
    'INSERT INTO posts (title,slug,excerpt,content,tag,date,published) VALUES (?,?,?,?,?,?,?)',
    [title, slug, excerpt||'', content||'', tag||'General', date||new Date().toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'}), (published===false||published==='0')?0:1]
  );
  saveDb();
  res.json({ success: true, id: info.lastInsertRowid, slug });
});

app.put('/admin/api/posts/:id', requireAdmin, (req, res) => {
  const { title, excerpt, content, tag, date, published } = req.body;
  run('UPDATE posts SET title=?,excerpt=?,content=?,tag=?,date=?,published=? WHERE id=?',
    [title, excerpt, content, tag, date, published?1:0, req.params.id]);
  saveDb();
  res.json({ success: true });
});

app.delete('/admin/api/posts/:id', requireAdmin, (req, res) => {
  run('DELETE FROM comments WHERE post_id=?', [req.params.id]);
  run('DELETE FROM posts WHERE id=?', [req.params.id]);
  saveDb();
  res.json({ success: true });
});

// ── PROJECTS CRUD ────────────────────────────────────────────
app.get('/admin/api/projects', requireAdmin, (req, res) => {
  res.json(queryAll('SELECT * FROM projects ORDER BY id DESC'));
});

app.post('/admin/api/projects', requireAdmin, (req, res) => {
  const { title, description, tag, tech, link, featured } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  const info = run('INSERT INTO projects (title,description,tag,tech,link,featured) VALUES (?,?,?,?,?,?)',
    [title, description||'', tag||'Project', tech||'', link||'#', featured?1:0]);
  saveDb();
  res.json({ success: true, id: info.lastInsertRowid });
});

app.put('/admin/api/projects/:id', requireAdmin, (req, res) => {
  const { title, description, tag, tech, link, featured } = req.body;
  run('UPDATE projects SET title=?,description=?,tag=?,tech=?,link=?,featured=? WHERE id=?',
    [title, description, tag, tech, link, featured?1:0, req.params.id]);
  saveDb();
  res.json({ success: true });
});

app.delete('/admin/api/projects/:id', requireAdmin, (req, res) => {
  run('DELETE FROM projects WHERE id=?', [req.params.id]);
  saveDb();
  res.json({ success: true });
});

// ── GALLERY ──────────────────────────────────────────────────
app.get('/admin/api/gallery', requireAdmin, (req, res) => {
  res.json(queryAll('SELECT * FROM gallery ORDER BY id DESC'));
});

app.post('/admin/api/upload', requireAdmin, upload.single('photo'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  const { alt, size } = req.body;
  const info = run('INSERT INTO gallery (filename,alt,size) VALUES (?,?,?)',
    [req.file.filename, alt||'', size||'normal']);
  saveDb();
  res.json({ success: true, id: info.lastInsertRowid, filename: req.file.filename });
});

app.put('/admin/api/gallery/:id', requireAdmin, (req, res) => {
  const { alt, size } = req.body;
  run('UPDATE gallery SET alt=?,size=? WHERE id=?', [alt, size, req.params.id]);
  saveDb();
  res.json({ success: true });
});

app.delete('/admin/api/gallery/:id', requireAdmin, (req, res) => {
  const row = queryOne('SELECT filename FROM gallery WHERE id=?', [req.params.id]);
  if (row) { const fp = path.join(UPLOADS, row.filename); if (fs.existsSync(fp)) fs.unlinkSync(fp); }
  run('DELETE FROM gallery WHERE id=?', [req.params.id]);
  saveDb();
  res.json({ success: true });
});

// ── RESEARCH CRUD ────────────────────────────────────────────
app.get('/admin/api/research', requireAdmin, (req, res) => {
  res.json(queryAll('SELECT * FROM research ORDER BY id DESC'));
});

app.post('/admin/api/research', requireAdmin, (req, res) => {
  const { title, abstract, type, year, tags, link } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  const info = run('INSERT INTO research (title,abstract,type,year,tags,link) VALUES (?,?,?,?,?,?)',
    [title, abstract||'', type||'Paper', year||String(new Date().getFullYear()), tags||'', link||'#']);
  saveDb();
  res.json({ success: true, id: info.lastInsertRowid });
});

app.put('/admin/api/research/:id', requireAdmin, (req, res) => {
  const { title, abstract, type, year, tags, link } = req.body;
  run('UPDATE research SET title=?,abstract=?,type=?,year=?,tags=?,link=? WHERE id=?',
    [title, abstract, type, year, tags, link, req.params.id]);
  saveDb();
  res.json({ success: true });
});

app.delete('/admin/api/research/:id', requireAdmin, (req, res) => {
  run('DELETE FROM research WHERE id=?', [req.params.id]);
  saveDb();
  res.json({ success: true });
});

// ── COMMENTS ─────────────────────────────────────────────────
app.get('/admin/api/comments', requireAdmin, (req, res) => {
  res.json(queryAll(`
    SELECT c.id, c.name, c.message, c.approved, c.created_at, p.title as post_title
    FROM comments c LEFT JOIN posts p ON p.id = c.post_id
    ORDER BY c.approved ASC, c.id DESC`));
});

app.put('/admin/api/comments/:id/approve', requireAdmin, (req, res) => {
  run('UPDATE comments SET approved=1 WHERE id=?', [req.params.id]);
  saveDb();
  res.json({ success: true });
});

app.delete('/admin/api/comments/:id', requireAdmin, (req, res) => {
  run('DELETE FROM comments WHERE id=?', [req.params.id]);
  saveDb();
  res.json({ success: true });
});

// ── ADMIN SPA ────────────────────────────────────────────────
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'admin', 'index.html')));
app.get('/blog',  (req, res) => res.sendFile(path.join(ROOT, 'blog.html')));

// ── START ────────────────────────────────────────────────────
initDb().then(() => {
  app.listen(PORT, () => {
    console.log('\n╔══════════════════════════════════════════╗');
    console.log('║  Darpan\'s Portfolio Server — Running     ║');
    console.log(`║  http://localhost:${PORT}                   ║`);
    console.log(`║  http://localhost:${PORT}/admin  (dashboard) ║`);
    console.log('║                                          ║');
    console.log('║  Username: darpan                        ║');
    console.log('║  Password: admin123                      ║');
    console.log('╚══════════════════════════════════════════╝\n');
  });
});
