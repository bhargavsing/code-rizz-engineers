import express from 'express';
import {
    createContest,
    getAllContests,
    getContestById,
    registerForContest,
    getLeaderboard,
    startVirtualContest,
    getUpcomingContest,
    submitSolution,
    getMySubmissions,
} from '../controllers/contestController.js';

import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin only
router.post('/create', protect, adminOnly, createContest);

// Public
router.get('/', getAllContests);
router.get('/upcoming', getUpcomingContest);
router.get('/:id', getContestById);
router.get('/:id/leaderboard', getLeaderboard);
router.get('/:id/my-submissions', protect, getMySubmissions);

// Protected
router.post('/:id/register', protect, registerForContest);
router.post('/:id/submit', protect, submitSolution);
router.post('/:id/virtual/start', protect, startVirtualContest);

export default router;