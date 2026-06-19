import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import { verifyCodeforcesHandle } from '../utils/codeforcesService.js';

// PUT /api/profile/codeforces-handle
export const updateCodeforcesHandle = async (req, res, next) => {
  try {
    const { handle } = req.body;

    if (!handle) {
      return next(new AppError('Please provide a Codeforces handle', 400));
    }

    // Verify handle exists on Codeforces
    const isValid = await verifyCodeforcesHandle(handle);
    if (!isValid) {
      return next(new AppError('Codeforces handle not found. Please check and try again', 400));
    }

    // Save to user profile
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { codeforcesHandle: handle },
      { new: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'Codeforces handle linked successfully!',
      data: user,
    });
  } catch (err) {
    next(err);
  }
};