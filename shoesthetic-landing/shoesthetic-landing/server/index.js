import express from 'express';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, '..', 'dist');
const PORT = process.env.PORT || 5000;

// Sample catalogue. The first entry is the pair from your screenshot; the others are placeholders.
const products = [
  { id: 'jordan-test-white', brand: 'Jordan', name: 'Test', color: 'White', price: 1100, compareAt: 1200, badge: 'Special price', sizes: [40, 41, 42], image: null },
  { id: 'street-runner-grey', brand: 'Shoesthetic', name: 'Street Runner', color: 'Grey', price: 1450, compareAt: null, badge: 'New', sizes: [40, 41, 42, 43], image: null },
  { id: 'court-low-cream', brand: 'Shoesthetic', name: 'Court Low', color: 'Cream', price: 1300, compareAt: 1600, badge: 'Sale', sizes: [39, 40, 41, 42], image: null },
];

// In-memory store for demo purposes. Use a database (MongoDB, PostgreSQL) in production.
const subscribers = new Set();

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/products', (_req, res) => res.json(products));

app.post('/api/subscribe', (req, res) => {
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  subscribers.add(email);
  res.status(201).json({ ok: true });
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

// In production, serve the built React app from one server.
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((err, _req, res, _next) => {
  res.status(err.status || 500).json({
    error: err.status === 400 ? 'Invalid request body.' : 'Server error.',
  });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
