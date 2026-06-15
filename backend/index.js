import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';
import passport from 'passport';
import fs from 'fs'; 
import { GoogleGenAI } from '@google/genai'; // 🤖 1. Imported official Google Gen AI SDK

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import paymentRoutes from './routes/payment.js';
import oauthRoutes from './routes/authOAuth.js';
import progressRoutes from './routes/progressRoutes.js';
import courseProgressRoutes from './routes/courseProgressRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import executeRoutes from './routes/executeRoutes.js';
import problemRoutes from './routes/problemRoutes.js';
import activityRoutes from './routes/activityRoutes.js';
import './config/passport.js';

import githubRoutes from './routes/github.js';

dotenv.config();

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

// Middleware (Ensuring body parsers are defined BEFORE the routes)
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

const RIZZAI_CATALOG_KNOWLEDGE = `

VERIFIED CODERIZZ COURSE CATALOG:
1. TCS NQT LIVE 2027 - INR 1999
- Access: Full live access until the TCS NQT 2027 exam day.
- Goal: Prepare for Foundation and Advanced profiles: Ninja, Digital, and Prime.
- Covers numerical, verbal, reasoning, advanced coding, arrays, strings, searching, sorting, recursion, DP essentials, previous-year questions, full mock tests, revision notes, and interview strategy.
- Uses beginner-friendly theory, shortcuts, hands-on coding, timed mocks, and detailed solutions.

2. Spring Boot Course 0 to 100 - INR 1999
- Access: Lifetime validity.
- Goal: Take an absolute beginner to production-ready enterprise backend engineering.
- Covers Spring Framework, IoC, dependency injection, beans, REST APIs, DTOs, Spring Data JPA, Hibernate, Liquibase/Flyway, Spring Security, JWT, role-based authorization, OAuth2, microservices, Eureka, API Gateway, Kafka, RabbitMQ, Redis, Docker, and Kubernetes.
- Includes production-oriented code, projects, architecture guidance, assignments, interview preparation, and code repositories.

3. Lovable Clone Project - INR 499
- Access: Instant ZIP delivery and lifetime file access.
- Goal: Provide a complete, customizable, production-ready project codebase.
- Includes Tailwind CSS themes, Framer Motion interactions, reusable components, assets, API/environment setup, webhooks, self-hosting, and deployment guidance for Vercel or Netlify.

FREE LEARNING:
- The Start Learning for Free area lets learners watch embedded CodeRizz YouTube lessons without leaving the website.
- It includes Spring Boot, project-based learning, and core computer science videos.

DSA PATTERN ROADMAP:
- CodeRizz provides a 300-question DSA practice sheet organized as 20 patterns with 15 questions per pattern.
- It teaches pattern recognition and interview problem-solving instead of random question memorization.
- Every question includes its difficulty, pattern guidance, and direct problem link.
- Patterns: Arrays & Hashing; Two Pointers; Sliding Window; Stack & Monotonic Stack; Binary Search; Linked List; Trees & BST; Tries & String Search; Heap & Priority Queue; Backtracking; Graphs BFS & DFS; Advanced Graphs; Greedy; Intervals & Scheduling; Dynamic Programming 1D; Dynamic Programming 2D; Bit Manipulation; Math & Geometry; Union Find & Connectivity; Design & Data Structures.
- Recommend learning one pattern, solving its questions from easy to hard, reviewing mistakes, and then continuing to the next pattern.

SUPPORT:
- Official Telegram community: https://t.me/Code_Riz
- For any question you cannot answer confidently, clearly say so and tell the learner to post it in Telegram.
- Always direct payment, enrollment, locked-course, access, and course-specific support queries to Telegram.
- Never invent prices, discounts, lectures, courses, projects, or features.
- When asked about a price, state the exact verified price and access duration.
`;

// API Routes

// 🚀 3. MOUNTED INTERACTIVE AI WIDGET CHAT ROUTE USING GEMINI WITH 300 WORD CONSTRAINT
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
        // Appending explicit brevity directives dynamically to your primary instructions
        systemInstruction: SYSTEM_KNOWLEDGE_BASE + RIZZAI_CATALOG_KNOWLEDGE + `
        \nSTRICT LENGTH CONSTRAINT:
        - Provide highly precise, compact, and dense answers.
        - Your total output MUST NOT exceed 300 words under any circumstance.
        - Cut out unnecessary conversational filler. Get straight to the facts.`,
        
        temperature: 0.2, // Lowered to optimize precision and exactness
        maxOutputTokens: 400 // Hard token ceiling setting limits output to roughly 280-300 words max
      }
    });

    return res.status(200).json({ reply: response.text });

  } catch (error) {
    console.error("Gemini Endpoint Exception Trace:", error);
    return res.status(500).json({ reply: "My internal system hit a routing hiccup. Please try prompting me again!" });
  }
});

// Mount your new routes onto your base API path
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
