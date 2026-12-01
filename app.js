// Load environment variables from .env (keeps MongoDB credentials out of app.js)
require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');
var passport = require('passport');

// Initialize MongoDB Atlas connection via separate config file
var connectDB = require('./config/db');
connectDB();

// passport setup
require('./config/passport')(passport);
// Import route handlers
var indexRouter = require('./routes/index');
var assignmentsRouter = require('./routes/assignments');
var authRouter = require('./routes/auth');
var app = express();
// needed for https callbacks on render
app.set('trust proxy', 1);
// Configure EJS view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
// Express middleware setup
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
// session and passport middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'coursetrack_session_secret',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());
// make logged-in user available in ejs views
app.use(function(req, res, next) {
  res.locals.user = req.user || null;
  next();
});
// Mount page, auth, and CRUD routes
app.use('/', indexRouter);
app.use('/assignments', assignmentsRouter);
app.use('/auth', authRouter);
// Catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});
// Error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});
module.exports = app;