import express from 'express';
import Razorpay from 'razorpay';
import nodemailer from 'nodemailer';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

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

// Webhook endpoint
router.post('/webhook', (req, res) => {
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
    // Payment successful
    const email = paymentEntity.email || 'user@example.com'; // Assuming email is in payment notes or something
    // For now, placeholder
    sendZipFile(email);
  }

  res.json({ status: 'ok' });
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