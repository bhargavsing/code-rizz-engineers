import CourseProgress from '../models/CourseProgress.js';
import User from '../models/User.js';

export const getCourseProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const progress = await CourseProgress.findOne({
      userId: req.user.id,
      courseId,
    });

    return res.status(200).json({
      success: true,
      completedLessons: progress?.completedLessons || [],
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const toggleLessonProgress = async (req, res) => {
  try {
    const { courseId, lessonId } = req.body;

    if (!courseId || !lessonId) {
      return res.status(400).json({
        success: false,
        message: 'Course ID and lesson ID are required',
      });
    }

    const user = await User.findById(req.user.id).select('purchasedCourses courseAccess');
    const access = user?.courseAccess.find((item) => item.courseId === courseId);
    const hasTimedAccess = Boolean(access?.validUntil && access.validUntil >= new Date());
    const hasLegacyAccess = Boolean(user?.purchasedCourses.includes(courseId) && !access);

    if (!hasTimedAccess && !hasLegacyAccess) {
      return res.status(403).json({
        success: false,
        message: 'Enroll in this course or extend validity before tracking lesson progress',
      });
    }

    const progress = await CourseProgress.findOneAndUpdate(
      { userId: req.user.id, courseId },
      { $setOnInsert: { userId: req.user.id, courseId } },
      { upsert: true, new: true }
    );

    const isCompleted = progress.completedLessons.includes(lessonId);
    progress.completedLessons = isCompleted
      ? progress.completedLessons.filter((id) => id !== lessonId)
      : [...progress.completedLessons, lessonId];
    await progress.save();

    return res.status(200).json({
      success: true,
      isCompleted: !isCompleted,
      completedLessons: progress.completedLessons,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
