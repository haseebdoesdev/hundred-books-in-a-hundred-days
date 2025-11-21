import express from 'express';
import { getAllBooks, updateBookStatus, reorderBooks } from '../controllers/bookController.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/books - Fetch all books (public)
router.get('/', getAllBooks);

// PUT /api/books/:id - Update book status (admin only)
router.put('/:id', authenticateAdmin, updateBookStatus);

// PUT /api/books/reorder - Reorder books within phase (admin only)
router.put('/reorder/phase', authenticateAdmin, reorderBooks);

export default router;
