import express from 'express';
import { updateCodeforcesHandle } from '../controllers/profileController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.put('/codeforces-handle', protect, updateCodeforcesHandle);

export default router;