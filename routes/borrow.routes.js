import express from 'express';
import { getAll, create, returnBook } from '../controllers/borrow.controller.js';
import { validateBorrow } from '../middewares/borrowvalidation.js';
import { verifyToken } from '../middewares/auth.middleware.js';

const router = express.Router();

// Toutes les routes sont protégées
router.get('/', verifyToken, getAll);
router.post('/', verifyToken, validateBorrow, create);
router.put('/return/:id', verifyToken, returnBook);

export default router;
