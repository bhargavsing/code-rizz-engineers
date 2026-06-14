import express from 'express';
import {
  getCourseProgress,
  toggleLessonProgress,
} from '../controllers/courseProgressController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:courseId', protect, getCourseProgress);
router.post('/toggle', protect, toggleLessonProgress);

export default router;
