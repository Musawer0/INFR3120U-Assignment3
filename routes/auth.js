var express = require('express');
var router = express.Router();
var passport = require('passport');

// show login page
router.get('/login', function(req, res, next) {
  if (req.isAuthenticated()) {
    return res.redirect('/assignments');
  }
  res.render('login', { title: 'Login' });
});
// start google login
router.get('/google', passport.authenticate('google', {
  scope: ['profile', 'email']
}));
// google callback
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/auth/login' }),
  function(req, res) {
    res.redirect('/assignments');
  }
);
// start github login
router.get('/github', passport.authenticate('github', {
  scope: ['user:email']
}));
// github callback
router.get('/github/callback',
  passport.authenticate('github', { failureRedirect: '/auth/login' }),
  function(req, res) {
    res.redirect('/assignments');
  }
);
// logout user
router.get('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) {
      return next(err);
    }
    res.redirect('/assignments');
  });
});

module.exports = router;