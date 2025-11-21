import express from 'express';
import { login, verifyToken } from '../controllers/authController.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// POST /api/auth/login - Admin login
router.post('/login', login);

// GET /api/auth/verify - Verify JWT token
router.get('/verify', authenticateAdmin, verifyToken);

export default router;
