var createError = require('http-errors');
var express = require('express');
var path = require('path');
var hbs = require('hbs');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
// Connect to MongoDB
require('./app_api/models/db');

// Import Routes
var indexRouter = require('./app_server/routes/index');
var travelRouter = require('./app_server/routes/travel');
var usersRouter = require('./app_server/routes/users');

// Import API Router - Module Five
var apiRouter = require('./app_api/routes/index');

var app = express();

// View engine setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');
app.set('view options', { layout: 'layouts/layout' });

hbs.registerPartials(
  path.join(__dirname, 'app_server', 'views', 'partials')
);

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(
  express.static(path.join(__dirname, 'public'), { index: false })
);

// Website Routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/users', usersRouter);

// REST API Routes - Module Five
app.use('/api', cors({ origin: 'http://localhost:4200' }), apiRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {

  // Set locals, only providing error in development
  res.locals.message = err.message;

  res.locals.error =
    req.app.get('env') === 'development' ? err : {};

  // Render the error page
  res.status(err.status || 500);
  res.render('error');

});

module.exports = app;