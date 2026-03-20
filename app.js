import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';


import authRoutes from './routes/auth.routes.js';
import categoryRoutes from './routes/category.routes.js';
import bookRoutes from './routes/book.routes.js';
import memberRoutes from './routes/member.routes.js';
import borrowRoutes from './routes/borrow.routes.js';
import statsRoutes from './routes/stats.routes.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();

// ─── Sécurité ─────────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors());
app.use(rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    message: { message: 'Trop de requêtes, réessayez dans 15 minutes.' },
}));

// ─── Middlewares globaux ───────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les images uploadées
app.use('/uploads', express.static(join(__dirname, 'uploads')));

// ─── Route de test ────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
    return res.status(200).json({ message: '✅ API Bibliothèque opérationnelle', version: '1.0.0' });
});

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/borrows', borrowRoutes);
app.use('/api/stats', statsRoutes);

// ─── 404 handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
    return res.status(404).json({ message: 'Route introuvable' });
});

// ─── Error handler global ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
    console.error(err.stack);
    return res.status(500).json({ message: 'Erreur interne du serveur', error: err.message });
});

export default app;
