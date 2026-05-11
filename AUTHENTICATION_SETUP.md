# Authentication System Setup Guide

## Installation

### Backend Dependencies
```bash
cd backend
npm install bcryptjs cookie-parser jsonwebtoken
```

### Frontend Dependencies
```bash
cd ../frontend
npm install axios
```

## Environment Setup

### Backend `.env` file
Located at `backend/.env`:
```
MONGO_URI=mongodb+srv://bhargavsingh317_db_user:E0DxcHPKaVdYpV4n@cluster0.abcd1.mongodb.net/myDatabase?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
NODE_ENV=development
PORT=5000
```

## Files Created/Updated

### Backend Files

1. **backend/models/User.js** (NEW)
   - User schema with bcrypt password hashing
   - Email validation and uniqueness
   - Password comparison method

2. **backend/controllers/authController.js** (NEW)
   - register: Create new user account
   - login: Authenticate user
   - logout: Clear session
   - getCurrentUser: Get logged-in user info

3. **backend/middleware/authMiddleware.js** (NEW)
   - protect: Verify JWT tokens
   - Check authorization

4. **backend/routes/authRoutes.js** (NEW)
   - POST /api/auth/register - Create account
   - POST /api/auth/login - Login
   - POST /api/auth/logout - Logout
   - GET /api/auth/me - Get current user (protected)

5. **backend/config/db.js** (UPDATED)
   - Enhanced MongoDB connection setup
   - Connection logging
   - Error handling

6. **backend/index.js** (UPDATED)
   - Added cookieParser middleware
   - Updated CORS with credentials
   - Added auth routes import

7. **backend/package.json** (UPDATED)
   - Added: bcryptjs, cookie-parser, jsonwebtoken, express-validator

### Frontend Files

1. **frontend/src/context/AuthContext.jsx** (NEW)
   - Auth state management
   - register, login, logout functions
   - User persistence on refresh
   - Error handling

2. **frontend/src/pages/Auth.jsx** (NEW)
   - Login/Signup form
   - Toggle between modes
   - Form validation
   - Error messages

3. **frontend/src/components/ProtectedRoute.jsx** (NEW)
   - Route protection wrapper
   - Redirect to /auth if not authenticated

4. **frontend/src/components/Navbar.jsx** (UPDATED)
   - Added user display
   - Added logout button
   - Changed "Get Started" to /auth link when logged out
   - Show user name when logged in

5. **frontend/src/App.jsx** (UPDATED)
   - Wrapped with AuthProvider
   - Added /auth route
   - Protected /dashboard route

6. **frontend/package.json** (UPDATED)
   - Added: axios

## Running the Project

### Terminal 1: Backend
```bash
cd backend
npm install
npm start
```

### Terminal 2: Frontend
```bash
cd frontend
npm install
npm run dev
```

## Testing the Authentication

1. **Open browser**: http://localhost:5173
2. **Navbar**: Click "Get Started" or navigate to `/auth`
3. **Signup**: Fill form with name, email, password
4. **Login**: Use same credentials
5. **Dashboard**: Click Dashboard link (protected)
6. **Logout**: Click logout in navbar

## API Endpoints

### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}

Response:
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Get Current User
```
GET /api/auth/me
Authorization: Bearer jwt_token

Response:
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Logout
```
POST /api/auth/logout

Response:
{
  "success": true,
  "message": "Logged out successfully"
}
```

## Security Features

✅ Passwords hashed with bcryptjs (10 salt rounds)
✅ JWT tokens stored in HTTP-only cookies
✅ CORS enabled with credentials
✅ Email uniqueness validation
✅ Protected routes require authentication
✅ JWT verification on protected endpoints
✅ Session persistence on page refresh
✅ Password confirmation on signup

## Existing Features Preserved

✅ All existing pages intact (Home, Courses, WelcomeVideo)
✅ Theme toggle functionality
✅ Mobile responsive navbar
✅ Razorpay payment integration
✅ YouTube video library
✅ Dashboard functionality

## Frontend Routes

- `/` - Home page
- `/auth` - Login/Signup page
- `/courses` - Course listing
- `/welcome-video` - Video library
- `/dashboard` - Dashboard (protected)

## Error Handling

- Invalid credentials: "Invalid credentials"
- Email already in use: "Email already in use"
- Password mismatch: "Passwords do not match"
- Missing fields: "Please provide all required fields"
- Unauthorized access: "Not authorized to access this route"

## Development Notes

- JWT expires in 7 days
- Cookies automatically set on login
- Cookies cleared on logout
- User data persists on page refresh via `/api/auth/me`
- All existing code remains unchanged
