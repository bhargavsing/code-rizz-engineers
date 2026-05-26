import Progress from '../models/Progress.js';

// @desc    Toggle question completion (Mark done / Unmark)
// @route   POST /api/progress/toggle
// @access  Private
export const toggleProgress = async (req, res) => {
  try {
    const { questionId, platform } = req.body;
    const userId = req.user.id; // Extracted from your protect middleware

    if (!questionId || !platform) {
      return res.status(400).json({ success: false, message: 'Please provide questionId and platform' });
    }

    // Check if this question is already marked as completed by the user
    const existingProgress = await Progress.findOne({ userId, questionId });

    if (existingProgress) {
      // If it exists, user is unchecking it -> Remove from DB
      await Progress.deleteOne({ _id: existingProgress._id });
      return res.status(200).json({ success: true, isCompleted: false, message: 'Question unmarked' });
    } else {
      // If it doesn't exist, user is checking it -> Save to DB
      const newProgress = await Progress.create({
        userId,
        questionId,
        platform,
      });
      return res.status(201).json({ success: true, isCompleted: true, data: newProgress });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all completed questions for the logged-in user
// @route   GET /api/progress
// @access  Private
export const getUserProgress = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find all records belonging to this user
    const progressRecords = await Progress.find({ userId }).select('questionId platform completedAt');

    return res.status(200).json({
      success: true,
      count: progressRecords.length,
      data: progressRecords,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};