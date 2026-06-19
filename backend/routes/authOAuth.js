import express from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();
const configuredClientURL = process.env.CLIENT_URL || process.env.FRONTEND_URL;
const isProduction = process.env.NODE_ENV === 'production';

const isLocalClientURL = (value) => (
  /^http:\/\/localhost:\d+$/.test(value)
  || /^http:\/\/127\.0\.0\.1:\d+$/.test(value)
);

const isAllowedClientURL = (value, requestOrigin) => {
  if (!value) return false;

  if (isLocalClientURL(value)) return true;

  if (isProduction) {
    return value === requestOrigin
      || (
        /^https:\/\//.test(value)
        && (value === process.env.CLIENT_URL || value === process.env.FRONTEND_URL)
      );
  }

  return isLocalClientURL(value)
    || value === requestOrigin
    || value === process.env.CLIENT_URL
    || value === process.env.FRONTEND_URL;
};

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
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  });

  return token;
};

const getClientURL = (req) => {
  const requestedClientURL = req.query.state;
  const requestOrigin = `${req.protocol}://${req.get('host')}`;

  if (isAllowedClientURL(requestedClientURL, requestOrigin)) {
    return requestedClientURL.replace(/\/$/, '');
  }

  if (isAllowedClientURL(configuredClientURL, requestOrigin)) {
    return configuredClientURL.replace(/\/$/, '');
  }

  if (!isProduction) return 'http://localhost:5173';
  return requestOrigin;
};

const getOAuthFailureURL = (req) => `${getClientURL(req)}/auth?oauth=failed`;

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
  (req, res, next) => passport.authenticate('google', {
    session: false,
    failureRedirect: getOAuthFailureURL(req),
  })(req, res, next),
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
  (req, res, next) => passport.authenticate('github', {
    session: false,
    failureRedirect: getOAuthFailureURL(req),
  })(req, res, next),
  completeOAuthLogin
);

export default router;
