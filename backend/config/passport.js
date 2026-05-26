import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as GithubStrategy } from 'passport-github2';
import User from '../models/User.js';

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
  try {
    let user = await User.findOne({ googleId: profile.id });
<<<<<<< HEAD
    const googleAvatar = profile.photos && profile.photos[0] ? profile.photos[0].value : null;
=======
>>>>>>> origin/varun-changes

    if (!user) {
      user = await User.findOne({ email: profile.emails[0].value });
      if (user) {
        user.googleId = profile.id;
<<<<<<< HEAD
        if (googleAvatar) user.avatar = googleAvatar;
=======
        user.avatar = profile.photos[0].value;
>>>>>>> origin/varun-changes
        await user.save();
      } else {
        user = await User.create({
          googleId: profile.id,
          name: profile.displayName,
          email: profile.emails[0].value,
<<<<<<< HEAD
          avatar: googleAvatar
        });
      }
    } else if (googleAvatar && user.avatar !== googleAvatar) {
      // Optional: Keeps image synchronized if user changes it on Google
      user.avatar = googleAvatar;
      await user.save();
=======
          avatar: profile.photos[0].value
        });
      }
>>>>>>> origin/varun-changes
    }
    done(null, user);
  } catch (err) {
    done(err, null);
  }
}));

passport.use(new GithubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: '/auth/github/callback',
  scope: ['user:email']
}, async (accessToken, refreshToken, profile, done) => {
  try {
    let user = await User.findOne({ githubId: profile.id });
<<<<<<< HEAD
    // GitHub provides avatars in profile._json.avatar_url reliably
    const githubAvatar = profile._json?.avatar_url || profile.photos?.[0]?.value || null;
=======
>>>>>>> origin/varun-changes

    if (!user) {
      const email = profile.emails?.[0]?.value || `${profile.username}@github.com`;
      user = await User.findOne({ email });
      if (user) {
        user.githubId = profile.id;
<<<<<<< HEAD
        if (githubAvatar) user.avatar = githubAvatar;
=======
        user.avatar = profile.photos[0].value;
>>>>>>> origin/varun-changes
        await user.save();
      } else {
        user = await User.create({
          githubId: profile.id,
          name: profile.displayName || profile.username,
          email,
<<<<<<< HEAD
          avatar: githubAvatar
        });
      }
    } else if (githubAvatar && user.avatar !== githubAvatar) {
      // Keep avatar synchronized
      user.avatar = githubAvatar;
      await user.save();
=======
          avatar: profile.photos[0].value
        });
      }
>>>>>>> origin/varun-changes
    }
    done(null, user);
  } catch (err) {
    done(err, null);
  }
}));

export default passport;