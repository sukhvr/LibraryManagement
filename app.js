var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');


const {dbConnection} =  require('./connection');
dbConnection();

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const onboardingRouter = require('./app/onboarding/onboarding.route');
const userRouter = require('./app/user/user.route');
const bookRouter = require('./app/book/book.route');
const borrowRouter = require('./app/borrow/borrow.route');
const categoryRouter = require('./app/category/category.route');
const verifyToken = require('./helper/privateMiddleware');
var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/onboarding', onboardingRouter);
app.use('/user',[verifyToken], userRouter);
app.use('/book',[verifyToken], bookRouter);
app.use('/borrow',[verifyToken], borrowRouter);
app.use('/category',[verifyToken], categoryRouter);



// app.use('')

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
