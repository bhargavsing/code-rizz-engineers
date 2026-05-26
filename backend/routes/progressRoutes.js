import express from 'express';
import { toggleProgress, getUserProgress } from '../controllers/progressController.js';
import { protect } from '../middleware/authMiddleware.js'; // Adjust path if needed

const router = express.Router();

// Both routes need authentication
router.post('/toggle', protect, toggleProgress);
router.get('/', protect, getUserProgress);

export default router;