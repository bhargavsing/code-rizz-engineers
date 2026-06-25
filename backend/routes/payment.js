import express from 'express';
import Razorpay from 'razorpay';
import nodemailer from 'nodemailer';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Razorpay instance (only if keys are provided)
let razorpay = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

// Nodemailer transporter (only if credentials are provided)
let transporter = null;
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

const addMonths = (date, months) => {
  const result = new Date(date);
  const originalDay = result.getDate();
  result.setMonth(result.getMonth() + months);

  if (result.getDate() !== originalDay) {
    result.setDate(0);
  }

  return result;
};

const extendCourseAccess = (user, courseId, paymentId, months = 6) => {
  if (!user.purchasedCourses.includes(courseId)) {
    user.purchasedCourses.push(courseId);
  }

  const now = new Date();
  const access = user.courseAccess.find((item) => item.courseId === courseId);
  if (paymentId && access?.paymentIds?.includes(paymentId)) {
    const error = new Error('This payment has already been used for this course');
    error.statusCode = 400;
    throw error;
  }

  const baseDate = access?.validUntil && access.validUntil > now ? access.validUntil : now;
  const validUntil = addMonths(baseDate, months);

  if (access) {
    access.validUntil = validUntil;
    access.lastPaymentId = paymentId;
    if (paymentId) {
      access.paymentIds = [...new Set([...(access.paymentIds || []), paymentId])];
    }
    access.updatedAt = now;
  } else {
    user.courseAccess.push({
      courseId,
      validUntil,
      lastPaymentId: paymentId,
      paymentIds: paymentId ? [paymentId] : [],
      updatedAt: now,
    });
  }

  return validUntil;
};

// Webhook endpoint
router.post('/webhook', async (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const signature = req.headers['x-razorpay-signature'];
  const body = JSON.stringify(req.body);

  // Verify webhook signature
  const expectedSignature = crypto.createHmac('sha256', secret).update(body).digest('hex');

  if (signature !== expectedSignature) {
    return res.status(400).json({ error: 'Invalid signature' });
  }

  const event = req.body.event;
  const paymentEntity = req.body.payload.payment.entity;

  if (event === 'payment.captured') {
    const email = (paymentEntity.email || paymentEntity.notes?.email || '').toLowerCase();
    const courseId = paymentEntity.notes?.courseId || paymentEntity.notes?.course || null;

    if (email && courseId) {
      try {
        const user = await User.findOne({ email });
        if (user) {
          extendCourseAccess(user, courseId, paymentEntity.id);
          await user.save();
        }
      } catch (err) {
        console.error('Webhook purchase update error:', err.message);
      }
    }

    if (email) {
      sendZipFile(email);
    }
  }

  res.json({ status: 'ok' });
});

// Verify payment and record course purchase for logged in users
router.post('/confirm', protect, async (req, res) => {
  const { courseId, paymentId } = req.body;

  if (!courseId || !paymentId) {
    return res.status(400).json({ success: false, message: 'Course ID and payment ID are required' });
  }

  if (!razorpay) {
    return res.status(500).json({ success: false, message: 'Razorpay is not configured' });
  }

  try {
    const payment = await razorpay.payments.fetch(paymentId);
    if (payment.status !== 'captured') {
      return res.status(400).json({ success: false, message: 'Payment has not been captured yet' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const validUntil = extendCourseAccess(user, courseId, paymentId);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Course access verified',
      purchasedCourses: user.purchasedCourses,
      validUntil,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({ success: false, message: error.message || 'Unable to verify payment' });
  }
});

// Verify payment and extend validity for a specific logged-in user's course
router.post('/extend-validity', protect, async (req, res) => {
  const { courseId, paymentId } = req.body;

  if (!courseId || !paymentId) {
    return res.status(400).json({ success: false, message: 'Course ID and payment ID are required' });
  }

  if (!razorpay) {
    return res.status(500).json({ success: false, message: 'Razorpay is not configured' });
  }

  try {
    const payment = await razorpay.payments.fetch(paymentId);
    if (payment.status !== 'captured') {
      return res.status(400).json({ success: false, message: 'Payment has not been captured yet' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (!user.purchasedCourses.includes(courseId)) {
      return res.status(403).json({
        success: false,
        message: 'Purchase this course before extending validity',
      });
    }

    const validUntil = extendCourseAccess(user, courseId, paymentId);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Course validity extended by 6 months',
      validUntil,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({ success: false, message: error.message || 'Unable to extend validity' });
  }
});

// Verify payment and record a paid call booking for logged in users
router.post('/confirm-call', protect, async (req, res) => {
  const { paymentId } = req.body;

  if (!paymentId) {
    return res.status(400).json({ success: false, message: 'Payment ID is required' });
  }

  if (!razorpay) {
    return res.status(500).json({ success: false, message: 'Razorpay is not configured' });
  }

  try {
    const payment = await razorpay.payments.fetch(paymentId);
    if (payment.status !== 'captured') {
      return res.status(400).json({ success: false, message: 'Payment has not been captured yet' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const alreadyUsed = await User.exists({ 'callBookings.paymentId': paymentId });
    if (alreadyUsed) {
      return res.status(400).json({ success: false, message: 'This payment ID has already been used' });
    }

    user.callBookings.push({ paymentId, paidAt: new Date() });
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Call payment verified',
      hasPaidCall: true,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Unable to verify call payment',
    });
  }
});

// Function to send zip file
const sendZipFile = async (email) => {
  if (!transporter) {
    console.log('Email transporter not configured');
    return;
  }

  const zipPath = path.join(__dirname, '../uploads/course.zip'); // Placeholder path

  if (!fs.existsSync(zipPath)) {
    console.log('Zip file not found');
    return;
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Your Course Materials',
    text: 'Thank you for your purchase. Attached is your course zip file.',
    attachments: [
      {
        filename: 'course.zip',
        path: zipPath,
      },
    ],
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

export default router;
