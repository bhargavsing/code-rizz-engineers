import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const sendTokenResponse = (user, statusCode, res) => {

  // change this in sendTokenResponse
  const token = jwt.sign(
    { id: user._id, role: user.role }, // ← add role here
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  const options = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  };

  res.status(statusCode).cookie('token', token, options).json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      purchasedCourses: user.purchasedCourses || [],
      courseAccess: user.courseAccess || [],
    },
  });
};

const addMonths = (date, months) => {
  const result = new Date(date);
  const originalDay = result.getDate();
  result.setMonth(result.getMonth() + months);

  if (result.getDate() !== originalDay) {
    result.setDate(0);
  }

  return result;
};

const ensureCourseAccess = (user, courseId, months = 6) => {
  if (!user.purchasedCourses.includes(courseId)) {
    user.purchasedCourses.push(courseId);
  }

  const now = new Date();
  const existingAccess = user.courseAccess.find((item) => item.courseId === courseId);
  const baseDate = existingAccess?.validUntil && existingAccess.validUntil > now
    ? existingAccess.validUntil
    : now;
  const validUntil = addMonths(baseDate, months);

  if (existingAccess) {
    existingAccess.validUntil = validUntil;
    existingAccess.updatedAt = now;
  } else {
    user.courseAccess.push({ courseId, validUntil, updatedAt: now });
  }

  return validUntil;
};

// Helper to check if DB connection is ready
const checkDatabaseConnection = () => {
  const state = mongoose.connection.readyState;
  // 0: disconnected, 1: connected, 2: connecting, 3: disconnecting
  return state === 1;
};

export const register = async (req, res) => {
  try {
    const { name, email, password, passwordConfirm } = req.body;

    if (!name || !email || !password || !passwordConfirm) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    if (password !== passwordConfirm) {
      return res.status(400).json({ success: false, message: 'Passwords do not match' });
    }

    // Check database connection
    if (!checkDatabaseConnection()) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Please check your MongoDB connection and try again.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'Email already in use' });
    }

    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
    });

    sendTokenResponse(user, 201, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    // Check database connection
    if (!checkDatabaseConnection()) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Please check your MongoDB connection and try again.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    sendTokenResponse(user, 200, res);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const logout = async (req, res) => {
  try {
    res.cookie('token', 'none', {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    });

    res.status(200).json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    // Check database connection
    if (!checkDatabaseConnection()) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Please check your MongoDB connection and try again.',
      });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        purchasedCourses: user.purchasedCourses || [],
        courseAccess: user.courseAccess || [],
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPurchasedCourses = async (req, res) => {
  try {
    if (!checkDatabaseConnection()) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Please check your MongoDB connection and try again.',
      });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      purchasedCourses: user.purchasedCourses || [],
      courseAccess: user.courseAccess || [],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const checkCourseAccess = async (req, res) => {
  try {
    if (!checkDatabaseConnection()) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Please check your MongoDB connection and try again.',
      });
    }

    const { courseId } = req.params;
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const now = new Date();
    const access = user.courseAccess.find((item) => item.courseId === courseId);
    const hasTimedAccess = Boolean(access?.validUntil && access.validUntil >= now);
    const hasLegacyAccess = user.purchasedCourses.includes(courseId) && !access;
    const hasAccess = hasTimedAccess || hasLegacyAccess;

    res.status(200).json({
      success: true,
      hasAccess,
      validUntil: access?.validUntil || null,
      isLegacyAccess: hasLegacyAccess,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const markCourseAsPurchased = async (req, res) => {
  try {
    if (!checkDatabaseConnection()) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Please check your MongoDB connection and try again.',
      });
    }

    const { courseId } = req.body;
    if (!courseId) {
      return res.status(400).json({ success: false, message: 'Course ID is required' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const validUntil = ensureCourseAccess(user, courseId);
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Course purchase recorded successfully',
      purchasedCourses: user.purchasedCourses,
      validUntil,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
