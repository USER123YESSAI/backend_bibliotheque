import express from 'express';
import { getAll, create, update, remove } from '../controllers/book.controller.js';
import { validateBook, validateBookUpdate } from '../middewares/bookvalidation.js';
import { verifyToken } from '../middewares/auth.middleware.js';
import upload from '../middewares/upload.js';

const router = express.Router();

// Toutes les routes sont protégées
router.get('/', verifyToken, getAll);
router.post('/', verifyToken, upload.single('cover_image'), validateBook, create);
router.put('/:id', verifyToken, upload.single('cover_image'), validateBookUpdate, update);
router.delete('/:id', verifyToken, remove);

export default router;
