var GoogleStrategy = require('passport-google-oauth20').Strategy;
var GitHubStrategy = require('passport-github2').Strategy;
var User = require('../models/user');

module.exports = function(passport) {
  var baseUrl = process.env.BASE_URL || 'http://localhost:3000';

  // save user id in session
  passport.serializeUser(function(user, done) {
    done(null, user.id);
  });
  // load user from session id
  passport.deserializeUser(function(id, done) {
    User.findById(id)
      .then(function(user) {
        done(null, user);
      })
      .catch(function(err) {
        done(err, null);
      });
  });
  // google strategy
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(new GoogleStrategy({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: baseUrl + '/auth/google/callback'
    }, function(accessToken, refreshToken, profile, done) {
      User.findOne({ provider: 'google', providerId: profile.id })
        .then(function(existingUser) {
          if (existingUser) {
            return done(null, existingUser);
          }
          var userEmail = '';
          if (profile.emails && profile.emails.length > 0) {
            userEmail = profile.emails[0].value;
          }
          var newUser = new User({
            provider: 'google',
            providerId: profile.id,
            displayName: profile.displayName || 'Google User',
            email: userEmail
          });
          return newUser.save().then(function(savedUser) {
            done(null, savedUser);
          });
        })
        .catch(function(err) {
          done(err, null);
        });
    }));
  }
  // github strategy
  if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    passport.use(new GitHubStrategy({
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: baseUrl + '/auth/github/callback'
    }, function(accessToken, refreshToken, profile, done) {
      User.findOne({ provider: 'github', providerId: profile.id })
        .then(function(existingUser) {
          if (existingUser) {
            return done(null, existingUser);
          }
          var userEmail = '';
          if (profile.emails && profile.emails.length > 0) {
            userEmail = profile.emails[0].value;
          }
          var newUser = new User({
            provider: 'github',
            providerId: profile.id,
            displayName: profile.displayName || profile.username || 'GitHub User',
            email: userEmail
          });
          return newUser.save().then(function(savedUser) {
            done(null, savedUser);
          });
        })
        .catch(function(err) {
          done(err, null);
        });
    }));
  }
};