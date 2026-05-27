import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';
import passport from 'passport';
import fs from 'fs'; 

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import paymentRoutes from './routes/payment.js';
import oauthRoutes from './routes/authOAuth.js';
import progressRoutes from './routes/progressRoutes.js';
import './config/passport.js';

import githubRoutes from './routes/github.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Required for secure cookies & OAuth callback protocols behind Render's reverse proxy
app.enable('trust proxy');

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors({
  origin: true,
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// Session middleware (required for passport)
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
}));

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// API Routes


// Mount your new routes onto your base API path
app.use('/api', githubRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/auth', oauthRoutes);
app.use('/api/progress', progressRoutes);

app.post('/api/theme', (req, res) => {
  res.json({ success: true, message: 'Theme updated' });
});

// Environment-Specific Routing Setup
if (process.env.NODE_ENV === 'production') {
  const pathOne = path.resolve(__dirname, '../frontend/dist');
  const pathTwo = path.resolve(__dirname, '../../frontend/dist');
  
  // Choose the path that contains index.html dynamically
  const finalStaticPath = fs.existsSync(path.join(pathOne, 'index.html')) ? pathOne : pathTwo;

  console.log(`✨ Express serving production assets from: ${finalStaticPath}`);

  // Serve static assets from the verified build directory
  app.use(express.static(finalStaticPath));

  // Fallback handler for client-side single page application routing
  app.get('*', (req, res) => {
    res.sendFile(path.join(finalStaticPath, 'index.html'));
  });
} else {
  // Development Mode Fallback
  console.log('🛠️ Running server in DEVELOPMENT mode.');
  
  app.get('/', (req, res) => {
    res.send('API running successfully in Development mode. Run Vite dev server for the frontend!');
  });
}

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    console.log('✅ Database connected successfully');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on port ${PORT} in [${process.env.NODE_ENV || 'development'}] mode`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

// Handle uncaught errors
process.on('unhandledRejection', (err) => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err);
  process.exit(1);
});