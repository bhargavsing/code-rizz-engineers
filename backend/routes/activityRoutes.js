import express from 'express';
import { getActivityHeatmap, recordCourseView } from '../controllers/activityController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getActivityHeatmap);
router.post('/course-view', protect, recordCourseView);

export default router;
