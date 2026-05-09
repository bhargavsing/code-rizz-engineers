import express from 'express';
const router = express.Router();

// Placeholder auth routes for future MERN features
router.post('/register', (req, res) => {
  res.status(201).json({ message: 'Register endpoint placeholder' });
});

router.post('/login', (req, res) => {
  res.status(200).json({ message: 'Login endpoint placeholder' });
});

// Theme preference endpoint
router.post('/theme', (req, res) => {
  const { theme } = req.body;
  // In a real app, save to database with user ID
  console.log('Theme preference received:', theme);
  res.status(200).json({ message: 'Theme preference saved', theme });
});

export default router;
