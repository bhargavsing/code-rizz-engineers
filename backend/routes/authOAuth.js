import express from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';

const router = express.Router();

const sendOAuthToken = (user, res) => {
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  // Exactly same cookie options as your existing auth
  res.cookie('token', token, {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Lax',
  });

  return token;
};

const getClientURL = (req) => {
  return req.hostname === 'localhost'
    ? 'http://localhost:3000'
    : process.env.CLIENT_URL;
};

// Google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/login' }),
  (req, res) => {
    sendOAuthToken(req.user, res);
    res.redirect(`${getClientURL(req)}/oauth-success`);
  }
);

// GitHub
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

router.get('/github/callback',
  passport.authenticate('github', { session: false, failureRedirect: '/login' }),
  (req, res) => {
    sendOAuthToken(req.user, res);
    res.redirect(`${getClientURL(req)}/oauth-success`);
  }
);

export default router;