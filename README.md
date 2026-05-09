# CoderizzEngineers Landing Page

Premium MERN landing page built with React + Vite, Tailwind CSS, Framer Motion, Lucide React, Express, and MongoDB.

## Features
- Dark futuristic landing page inspired by takeUforward
- Responsive mobile/tablet/desktop layout
- Glassmorphism hero UI with animated dashboard card
- Tailwind-only styling
- React Router DOM routing support
- Backend Express server with MongoDB connection boilerplate
- Placeholder auth routes for future MERN expansion

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Start the frontend dev server:
   ```bash
   npm run dev
   ```
4. Start the backend server:
   ```bash
   npm run server
   ```

## Project structure
- `src/` - Vite React frontend
- `src/components` - reusable UI components
- `src/pages` - page views
- `server/` - Express backend
- `server/config/db.js` - MongoDB connection
- `server/routes/auth.js` - auth route placeholders
