import mongoose from 'mongoose';
import ActivityEvent from '../models/ActivityEvent.js';
import Progress from '../models/Progress.js';

const DATE_FORMAT = '%Y-%m-%d';

const aggregateByUtcDate = (model, userId, dateField, startDate) => model.aggregate([
  { $match: { userId, [dateField]: { $gte: startDate } } },
  {
    $group: {
      _id: { $dateToString: { format: DATE_FORMAT, date: `$${dateField}`, timezone: 'UTC' } },
      activityCount: { $sum: 1 },
    },
  },
]);

export const getActivityHeatmap = async (req, res) => {
  try {
    const requestedDays = Number.parseInt(req.query.days, 10);
    const days = Number.isFinite(requestedDays)
      ? Math.min(730, Math.max(30, requestedDays))
      : 365;
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const endDate = new Date();
    const startDate = new Date(endDate);
    startDate.setUTCDate(startDate.getUTCDate() - (days - 1));
    startDate.setUTCHours(0, 0, 0, 0);

    const [dsaActivity, cachedActivity] = await Promise.all([
      aggregateByUtcDate(Progress, userId, 'completedAt', startDate),
      aggregateByUtcDate(ActivityEvent, userId, 'occurredAt', startDate),
    ]);

    const totals = new Map();
    for (const record of [...dsaActivity, ...cachedActivity]) {
      totals.set(record._id, (totals.get(record._id) || 0) + record.activityCount);
    }

    const activity = Array.from({ length: days }, (_, index) => {
      const date = new Date(startDate);
      date.setUTCDate(startDate.getUTCDate() + index);
      const key = date.toISOString().slice(0, 10);
      return { date: key, activityCount: totals.get(key) || 0 };
    });
    const totalSubmissions = activity.reduce((sum, day) => sum + day.activityCount, 0);
    const totalActiveDays = activity.filter((day) => day.activityCount > 0).length;
    let maxStreak = 0;
    let currentStreak = 0;
    for (const day of activity) {
      currentStreak = day.activityCount > 0 ? currentStreak + 1 : 0;
      maxStreak = Math.max(maxStreak, currentStreak);
    }

    return res.json({
      success: true,
      activity,
      summary: {
        totalSubmissions,
        totalActiveDays,
        maxStreak,
      },
      meta: {
        timezone: 'UTC',
        days,
        cacheSources: ['leetcode', 'codeforces'],
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const recordCourseView = async (req, res) => {
  try {
    const { courseId, moduleId } = req.body;
    if (!courseId || moduleId === undefined || moduleId === null) {
      return res.status(400).json({ success: false, message: 'Course ID and module ID are required' });
    }

    const date = new Date().toISOString().slice(0, 10);
    await ActivityEvent.findOneAndUpdate(
      {
        userId: req.user.id,
        source: 'course',
        externalId: `${courseId}:${moduleId}:${date}`,
      },
      { $setOnInsert: { occurredAt: new Date() } },
      { upsert: true }
    );

    return res.json({ success: true });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
