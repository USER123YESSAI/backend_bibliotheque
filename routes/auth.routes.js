import express from 'express';
import { register, login, profile } from '../controllers/user.controllers.js';
import { validateRegister, validateLogin } from '../middewares/authvalidation.js';
import { verifyToken } from '../middewares/auth.middleware.js';

const router = express.Router();

// POST /api/auth/register
router.post('/register', validateRegister, register);

// POST /api/auth/login
router.post('/login', validateLogin, login);

// GET /api/auth/profile (protégé)
router.get('/profile', verifyToken, profile);

export default router;
