var express = require('express');
var router = express.Router();
var passport = require('passport');
var User = require('../models/user').User;

// Register page
router.get('/register', function(req, res, next) {
    if (req.isAuthenticated()) {
        return res.redirect('/bags/coach');
    }

    res.render('Auth/register', {
        title: 'Register',
        message: req.flash('registerMessage')
    });
});

// Register form
router.post('/register', function(req, res, next) {
    var newUser = new User({
        username: req.body.username,
        email: req.body.email,
        displayName: req.body.displayName
    });

    

    User.register(newUser, req.body.password, function(err) {
        if (err) {
            console.log(err);
            req.flash('registerMessage', 'Registration failed. Please try again.');
            return res.redirect('/users/register');
        }

        req.flash('success', 'Registration successful! Please log in.');
        res.redirect('/login');
    });
});

module.exports = router;