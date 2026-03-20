import express from 'express';
import { getAll, create, update, remove } from '../controllers/member.controller.js';
import { validateMember, validateMemberUpdate } from '../middewares/membervalidation.js';
import { verifyToken } from '../middewares/auth.middleware.js';

const router = express.Router();

// Toutes les routes sont protégées
router.get('/', verifyToken, getAll);
router.post('/', verifyToken, validateMember, create);
router.put('/:id', verifyToken, validateMemberUpdate, update);
router.delete('/:id', verifyToken, remove);

export default router;
