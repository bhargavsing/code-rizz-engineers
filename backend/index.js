import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';
import passport from 'passport';
import fs from 'fs'; 
import { OpenAI } from 'openai'; // 🤖 1. Imported OpenAI SDK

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

// Initialize OpenAI instance safely using variables from your existing .env file
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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

// 🧠 2. YOUR GLOBAL SYSTEM KNOWLEDGE BASE CONTEXT
const SYSTEM_KNOWLEDGE_BASE = `
You are the elite AI platform assistant ("RizzAI") for our premium backend engineering academy.
Your job is to answer questions about the courses, the instructor, and general career advice based strictly on the context below.

ABOUT THE INSTRUCTOR:
- An expert software developer and technical instructor specializing in enterprise Java and Spring Boot backend structures.
- Highly proficient in production-ready patterns, database architectures, and Data Structures & Algorithms (DSA).

OUR PRIMARY RUNNING COURSE:
- Title: Spring Boot 0 to 100 (Complete Backend Engineering Track)
- Structure: A comprehensive multi-part series consisting of 21 core structural lectures.
- Key Topics Covered: Foundation setups, PostgreSQL database configurations, Spring Security integration, JSON Web Tokens (JWT) authentication, and building microservices.
- Major Hands-on Project: "Building Lovable Clone" – a production-grade application feature implementation.
- Focus Areas: Building clean REST clients, securing API endpoints, database normalization, and setting up automated testing pipelines.

BEHAVIORAL DIRECTIVES:
- Keep answers encouraging, direct, and technically accurate.
- Format course details or module outlines using clean markdown bullet points.
- If a user asks questions completely unrelated to Java, Spring Boot, or the instructor's background, politely redirect them back to your core academy curriculum focus.
- Never invent details or add fake lectures that are not specified in the track details above.
`;

// API Routes

// 🚀 3. MOUNT THE NEW INTERACTIVE AI WIDGET CHAT ROUTE
app.post('/api/chat', async (req, res) => {
  try {
    const { message, chatHistory } = req.body;

    // Map message roles cleanly to fit precisely what OpenAI expects
    const historicalMessages = chatHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.content
    }));

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Exceptionally fast and budget friendly
      messages: [
        { role: 'system', content: SYSTEM_KNOWLEDGE_BASE },
        ...historicalMessages,
        { role: 'user', content: message }
      ],
      temperature: 0.3, // Keeps responses focused directly onto your injected context guidelines
    });

    const aiReply = completion.choices[0].message.content;
    return res.status(200).json({ reply: aiReply });

  } catch (error) {
    console.error("OpenAI Endpoint Exception Trace:", error);
    return res.status(500).json({ reply: "My internal system hit a routing hiccup. Please try prompting me again!" });
  }
});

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