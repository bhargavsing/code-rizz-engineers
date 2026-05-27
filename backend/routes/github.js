import express from 'express';
import axios from 'axios';

const router = express.Router();

// 1. Redirect user to GitHub OAuth Login Screen
router.get('/auth/github', (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const redirectUri = `${process.env.BACKEND_URL}/api/auth/github/callback`;
  
  res.redirect(`https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=repo`);
});

// 2. GitHub Callback Handler: Exchanges temporary code for user access token
router.get('/auth/github/callback', async (req, res) => {
  const { code } = req.query;
  
  try {
    const response = await axios.post('https://github.com/login/oauth/access_token', {
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code
    }, {
      headers: { accept: 'application/json' }
    });

    const accessToken = response.data.access_token;

    if (!accessToken) {
      return res.redirect(`${process.env.FRONTEND_URL}/practice?error=no_token`);
    }

    // TODO: Link this token to your user model in your database here
    
    // Send user back to your frontend dashboard with success query param
    res.redirect(`${process.env.FRONTEND_URL}/practice?github=connected`);
  } catch (error) {
    console.error('GitHub OAuth Callback Error:', error.message);
    res.redirect(`${process.env.FRONTEND_URL}/practice?error=auth_failed`);
  }
});

// Export using ES Module syntax
export default router;