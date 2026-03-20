import express from 'express';
import { getAll, create, update, remove } from '../controllers/category.controller.js';
import { validateCategory } from '../middewares/categoryvalidation.js';
import { verifyToken } from '../middewares/auth.middleware.js';

const router = express.Router();

// Toutes les routes sont protégées
router.get('/', verifyToken, getAll);
router.post('/', verifyToken, validateCategory, create);
router.put('/:id', verifyToken, validateCategory, update);
router.delete('/:id', verifyToken, remove);

export default router;
