import mongoose from 'mongoose';
import CourseProgress from '../models/CourseProgress.js';
import Progress from '../models/Progress.js';
import User from '../models/User.js';

const TOTAL_DSA_QUESTIONS = 300;
const QUESTIONS_PER_LEVEL = 30;

const calculateStreak = (records) => {
  const dates = [...new Set(records.map((record) => (
    new Date(record.completedAt).toISOString().slice(0, 10)
  )))].sort().reverse();

  if (!dates.length) return 0;

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const latestDate = dates[0];
  if (
    latestDate !== today.toISOString().slice(0, 10)
    && latestDate !== yesterday.toISOString().slice(0, 10)
  ) {
    return 0;
  }

  let streak = 1;
  let cursor = new Date(`${dates[0]}T00:00:00.000Z`);

  for (let index = 1; index < dates.length; index += 1) {
    const expected = new Date(cursor);
    expected.setUTCDate(expected.getUTCDate() - 1);
    if (dates[index] !== expected.toISOString().slice(0, 10)) break;
    streak += 1;
    cursor = expected;
  }

  return streak;
};

export const getDashboard = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const user = await User.findById(userId).select(
      'name email avatar purchasedCourses courseAccess callBookings createdAt'
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const [dsaRecords, courseProgress, leaderboard, userCount] = await Promise.all([
      Progress.find({ userId }).select('questionId platform completedAt').lean(),
      CourseProgress.find({ userId }).select('courseId completedLessons updatedAt').lean(),
      Progress.aggregate([
        { $group: { _id: '$userId', completed: { $sum: 1 } } },
        { $sort: { completed: -1, _id: 1 } },
      ]),
      User.countDocuments(),
    ]);

    const completedQuestions = Math.min(dsaRecords.length, TOTAL_DSA_QUESTIONS);
    const level = Math.min(10, Math.floor(completedQuestions / QUESTIONS_PER_LEVEL) + 1);
    const currentLevelStart = (level - 1) * QUESTIONS_PER_LEVEL;
    const nextLevelTarget = level === 10 ? TOTAL_DSA_QUESTIONS : level * QUESTIONS_PER_LEVEL;
    const levelProgress = level === 10
      ? 100
      : Math.round(
          ((completedQuestions - currentLevelStart) / QUESTIONS_PER_LEVEL) * 100
        );
    const rank = leaderboard.filter((entry) => entry.completed > dsaRecords.length).length + 1;

    return res.status(200).json({
      success: true,
      dashboard: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          memberSince: user.createdAt,
        },
        dsa: {
          completedQuestions,
          totalQuestions: TOTAL_DSA_QUESTIONS,
          level,
          maxLevel: 10,
          levelProgress,
          nextLevelTarget,
          rank,
          rankedLearners: Math.max(userCount, 1),
          streak: calculateStreak(dsaRecords),
          records: dsaRecords,
        },
        enrolledCourseIds: user.purchasedCourses || [],
        courseAccess: user.courseAccess || [],
        hasPaidCall: Boolean(user.callBookings?.length),
        callBookings: user.callBookings || [],
        courseProgress,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
