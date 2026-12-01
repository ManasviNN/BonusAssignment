const path = require('path');

require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

let DB = require('./db');
let createError = require('http-errors');
let express = require('express');
//let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');
let session = require('express-session');
let passport = require('passport');
let passportLocalMongoose = require('passport-local-mongoose');
let localStrategy = passportLocalMongoose.Strategy;
let flash = require('connect-flash');
let cors = require('cors');
let indexRouter = require('../routes/index');
let usersRouter = require('../routes/users');
let bagsRouter = require('../routes/coach');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

let app = express();

const mongoose = require('mongoose');
//let DB = require('./db');
mongoose.connect(DB.URI);
let mongoDB = mongoose.connection;
mongoDB.on('error', console.error.bind(console, 'Connection Error'));
mongoDB.once('open', ()=>(
  console.log('Connected to MongoDB')
))

app.use(session({
  secret: "Someseret",
  saveUninitialized:false,
  resave:false
}))

let userModel = require('../models/user');
let User = userModel.User;

app.use(flash());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use(passport.initialize());
app.use(passport.session());

// view engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');




app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.static(path.join(__dirname, '../node_modules')));


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/bags', bagsRouter);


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

