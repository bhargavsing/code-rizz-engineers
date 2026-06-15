import express from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();
const configuredClientURL = process.env.CLIENT_URL || process.env.FRONTEND_URL;
const oauthFailureURL = `${configuredClientURL || (
  process.env.NODE_ENV === 'production'
    ? process.env.BACKEND_URL || 'http://localhost:5000'
    : 'http://localhost:5173'
)}/auth?oauth=failed`;

const sendOAuthToken = (user, res) => {
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  // Exactly same cookie options as your existing auth
  res.cookie('token', token, {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  });

  return token;
};

const getClientURL = (req) => {
  const requestedClientURL = req.query.state;
  const requestOrigin = `${req.protocol}://${req.get('host')}`;
  if (
    requestedClientURL
    && (
      /^http:\/\/localhost:\d+$/.test(requestedClientURL)
      || /^http:\/\/127\.0\.0\.1:\d+$/.test(requestedClientURL)
      || requestedClientURL === requestOrigin
      || requestedClientURL === process.env.CLIENT_URL
      || requestedClientURL === process.env.FRONTEND_URL
    )
  ) {
    return requestedClientURL;
  }

  if (configuredClientURL) return configuredClientURL.replace(/\/$/, '');
  if (process.env.NODE_ENV !== 'production') return 'http://localhost:5173';
  return requestOrigin;
};

const completeOAuthLogin = (req, res) => {
  const token = sendOAuthToken(req.user, res);
  const destination = `${getClientURL(req)}/oauth-success#token=${encodeURIComponent(token)}`;
  res.redirect(destination);
};

// Google
router.get('/google', (req, res, next) => {
  const state = req.query.client_url;
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    state,
  })(req, res, next);
});

router.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: oauthFailureURL }),
  completeOAuthLogin
);

// GitHub
router.get('/github', (req, res, next) => {
  const state = req.query.client_url;
  passport.authenticate('github', {
    scope: ['user:email'],
    state,
  })(req, res, next);
});

router.get('/github/callback',
  passport.authenticate('github', { session: false, failureRedirect: oauthFailureURL }),
  completeOAuthLogin
);

export default router;
