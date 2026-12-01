
const express = require('express');
const router = express.Router();
const passport = require('passport');

// Home page
router.get('/', (req, res) => {
    res.render('index', {
        title: 'Home'
    });
});

//login page
router.get('/login', (req, res) => {
    if (req.isAuthenticated()) {
        return res.redirect('/bags/coach');
    }

    res.render('Auth/login', {
        title: 'Login',
        message: req.flash('loginMessage'),
        displayName: ''
    });
});

// Process local login
router.post('/login', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return next(err);
        }

        if (!user) {
            req.flash('loginMessage', 'Invalid username or password');
            return res.redirect('/login');
        }

        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }

            req.flash('success', 'You are now logged in!');
            return res.redirect('/bags/coach');
        });
    })(req, res, next);
});


// Start Google 
router.get('/auth/google',
    passport.authenticate('google', {
        scope: ['profile']
    })
);
router.get('/auth/github',
    passport.authenticate('github', { scope: ['user:email'] })
);

router.get('/auth/google/callback', (req, res, next) => {
    console.log('GOOGLE CALLBACK ROUTE REACHED');
    next();
});

// Google sends the user back here after login
router.get('/auth/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/login'
    }),
    (req, res) => {
        console.log('GOOGLE LOGIN SUCCESS');
        console.log('Authenticated user:', req.user);
        req.flash('success', 'You are now logged in with Google!');
        res.redirect('/bags/coach');
    }
);

router.get('/auth/github/callback',
    passport.authenticate('github', { failureRedirect: '/login' }),
    (req, res) => {
        req.flash('success', 'You are now logged in with GitHub!');
        res.redirect('/bags/coach');
    }
);


// Logout
router.get('/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        req.flash('success', 'You have logged out.');
        res.redirect('/');
    });
});

module.exports = router;
