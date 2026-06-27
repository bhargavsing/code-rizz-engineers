import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';
import passport from 'passport';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai'; 
import profileRoutes from './routes/profileRoutes.js';
// 1. Initialize environment variables immediately after core imports
dotenv.config();

// Connect configurations & hooks
import connectDB from './config/db.js';
import './utils/contestCron.js';
import './config/passport.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import paymentRoutes from './routes/payment.js';
import oauthRoutes from './routes/authOAuth.js';
import progressRoutes from './routes/progressRoutes.js';
import githubRoutes from './routes/github.js';
import contestRoutes from './routes/contestRoutes.js';
import courseProgressRoutes from './routes/courseProgressRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import executeRoutes from './routes/executeRoutes.js';
import problemRoutes from './routes/problemRoutes.js';
import activityRoutes from './routes/activityRoutes.js';

// ⚠️ Crucial Fix: Ensure your errorHandler middleware is imported so it doesn't throw an undefined error
// Update this path if your errorHandler is located elsewhere!
import errorHandler from './middleware/errorHandler.js'; 

// 2. Initialize the Express App instance
const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Gemini safely using variables from your .env file
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Required for secure cookies & OAuth callback protocols behind Render's reverse proxy
app.enable('trust proxy');

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 3. Apply Global Middleware BEFORE defining any routes
app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Session middleware (required for passport)
app.use(session({
  secret: process.env.SESSION_SECRET || 'fallback_secret',
  resave: false,
  saveUninitialized: false,
}));

// Passport middleware
app.use('/api/profile', profileRoutes);
app.use(passport.initialize());
app.use(passport.session());

// 🧠 SYSTEM KNOWLEDGE BASE CONTEXT FOR GEMINI
const SYSTEM_KNOWLEDGE_BASE = `
You are the elite AI platform assistant ("RizzAI") for our premium backend engineering academy.
Your job is to answer questions about the courses, the instructor, and general career advice based strictly on the context below.

ABOUT THE INSTRUCTOR:
- An expert software developer and technical instructor specializing in enterprise Java and Spring Boot backend structures.
- Highly proficient in production-ready patterns, database architectures, and Data Structures & Algorithms (DSA).

ABOUT BHARGAV SINGH DANU:
- Bhargav Singh Danu is the founder of CoderizzEngineers.
- In his final year, he earned 4 offer letters and cracked 8 LPA+ job opportunities.
- He cracked CDAC CCAT and has additional career, exam, placement, and engineering journey details available through the academy context.
- When users ask about Bhargav, describe him as a practical engineering mentor who teaches from real placement, exam, and project-building experience.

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

// 4. API Endpoints and Custom Routes
app.use('/api/contests', contestRoutes);

// 🚀 MOUNTED INTERACTIVE AI WIDGET CHAT ROUTE USING GEMINI WITH 300 WORD CONSTRAINT
app.post('/api/chat', async (req, res) => {
  try {
    const { message, chatHistory } = req.body;

    // Format the incoming React chat history to map to Gemini's expected structure
    const contents = chatHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model', // ⚠️ Gemini expects 'model' instead of 'assistant'
      parts: [{ text: msg.content }]
    }));

    // Append the newest user prompt onto the timeline payload array
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    // Request text completion using Gemini 2.5 Flash
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_KNOWLEDGE_BASE + `
        \nSTRICT LENGTH CONSTRAINT:
        - Provide highly precise, compact, and dense answers.
        - Your total output MUST NOT exceed 300 words under any circumstance.
        - Cut out unnecessary conversational filler. Get straight to the facts.`,

        temperature: 0.2, 
        maxOutputTokens: 400 
      }
    });

    return res.status(200).json({ reply: response.text });

  } catch (error) {
    console.error("Gemini Endpoint Exception Trace:", error);
    return res.status(500).json({ reply: "My internal system hit a routing hiccup. Please try prompting me again!" });
  }
});

// Mount other application routes
app.use('/api', githubRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/auth', oauthRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/course-progress', courseProgressRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/execute', executeRoutes);
app.use('/api/problems', problemRoutes);
app.use('/api/activity-heatmap', activityRoutes);

app.post('/api/theme', (req, res) => {
  res.json({ success: true, message: 'Theme updated' });
});

// Keep missing API routes from falling through to the frontend SPA and returning HTML.
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found' });
});

// Environment-Specific Routing Setup
if (process.env.NODE_ENV === 'production') {
  const pathOne = path.resolve(__dirname, '../frontend/dist');
  const pathTwo = path.resolve(__dirname, '../../frontend/dist');

  const finalStaticPath = fs.existsSync(path.join(pathOne, 'index.html')) ? pathOne : pathTwo;

  console.log(`✨ Express serving production assets from: ${finalStaticPath}`);

  app.use(express.static(finalStaticPath));

  app.get('*', (req, res) => {
    res.sendFile(path.join(finalStaticPath, 'index.html'));
  });
} else {
  console.log('🛠️ Running server in DEVELOPMENT mode.');

  app.get('/', (req, res) => {
    res.send('API running successfully in Development mode. Run Vite dev server for the frontend!');
  });
}

// 5. Global Error Handling Middleware (Must be attached AFTER all routes)
app.use(errorHandler);

// 6. Start Server Function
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
