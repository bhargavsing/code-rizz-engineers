import dotenv from 'dotenv';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as GithubStrategy } from 'passport-github2';
import User from '../models/User.js';

dotenv.config();

const backendURL = process.env.BACKEND_URL || 'http://localhost:5000';
const googleCallbackURL = process.env.GOOGLE_CALLBACK_URL || `${backendURL}/auth/google/callback`;

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: googleCallbackURL,
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const googleEmail = profile.emails?.[0]?.value?.trim().toLowerCase();
    if (!googleEmail) {
      return done(new Error('Google did not provide an email address'), null);
    }

    let user = await User.findOne({ googleId: profile.id });
    const googleAvatar = profile.photos && profile.photos[0] ? profile.photos[0].value : null;

    if (!user) {
      user = await User.findOne({ email: googleEmail });
      if (user) {
        user.googleId = profile.id;
        if (googleAvatar) user.avatar = googleAvatar;
        await user.save();
      } else {
        user = await User.create({
          googleId: profile.id,
          name: profile.displayName,
          email: googleEmail,
          avatar: googleAvatar
        });
      }
    } else if (googleAvatar && user.avatar !== googleAvatar) {
      // Optional: Keeps image synchronized if user changes it on Google
      user.avatar = googleAvatar;
      await user.save();
    }
    done(null, user);
  } catch (err) {
    done(err, null);
  }
}));

passport.use(new GithubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: `${backendURL}/auth/github/callback`,
  scope: ['user:email']
}, async (accessToken, refreshToken, profile, done) => {
  try {
    let user = await User.findOne({ githubId: profile.id });
    // GitHub provides avatars in profile._json.avatar_url reliably
    const githubAvatar = profile._json?.avatar_url || profile.photos?.[0]?.value || null;

    if (!user) {
      const email = profile.emails?.[0]?.value || `${profile.username}@github.com`;
      user = await User.findOne({ email });
      if (user) {
        user.githubId = profile.id;
        if (githubAvatar) user.avatar = githubAvatar;
        await user.save();
      } else {
        user = await User.create({
          githubId: profile.id,
          name: profile.displayName || profile.username,
          email,
          avatar: githubAvatar
        });
      }
    } else if (githubAvatar && user.avatar !== githubAvatar) {
      // Keep avatar synchronized
      user.avatar = githubAvatar;
      await user.save();
    }
    done(null, user);
  } catch (err) {
    done(err, null);
  }
}));

export default passport;
