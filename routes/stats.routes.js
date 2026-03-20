import express from 'express';
import { bookStats, memberStats, borrowStats } from '../controllers/stats.controller.js';
import { verifyToken } from '../middewares/auth.middleware.js';

const router = express.Router();

// Toutes les routes sont protégées
router.get('/books', verifyToken, bookStats);
router.get('/members', verifyToken, memberStats);
router.get('/borrows', verifyToken, borrowStats);

export default router;
