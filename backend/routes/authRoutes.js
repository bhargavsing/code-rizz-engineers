import express from 'express';
import {
  register,
  login,
  logout,
  getCurrentUser,
  getPurchasedCourses,
  checkCourseAccess,
  markCourseAsPurchased,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', protect, getCurrentUser);

router.get('/purchases', protect, getPurchasedCourses);
router.get('/purchases/:courseId', protect, checkCourseAccess);
router.post('/purchase', protect, markCourseAsPurchased);

export default router;
