
const express = require('express');
const router = express.Router();

const Bag = require('../models/coach');

// only authenticated users can continue
function isAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    req.flash('loginMessage', 'Please log in to perform this action.');
    return res.redirect('/login');
}

/* CREATE */
router.get('/add', isAuthenticated, (req, res) => {
    res.render('bags/add', {
        title: 'Add Bag'
    });
});

// Save a new bag
router.post('/add', isAuthenticated, async (req, res, next) => {
    try {
        await Bag.create({
            model: req.body.model,
            style_number: req.body.style_number,
            colour: req.body.colour,
            price: req.body.price,
            rating: req.body.rating
        });

        res.redirect('/bags/coach');
    } catch (err) {
        next(err);
    }
});

/* READ */
// Public catalog 
router.get('/coach', async (req, res, next) => {
    try {
        const Baglist = await Bag.find();

        res.render('bags/coach', {
            title: 'Coach Bags',
            Baglist: Baglist
        });
    } catch (err) {
        next(err);
    }
});

/* UPDATE */
// Display Edit form 
router.get('/edit/:id', isAuthenticated, async (req, res, next) => {
    try {
        const EditBag = await Bag.findById(req.params.id);

        if (!EditBag) {
            return res.status(404).send('Bag not found');
        }

        res.render('bags/edit', {
            title: 'Edit Bag',
            Bag: EditBag
        });
    } catch (err) {
        next(err);
    }
});

// Save changes 
router.post('/edit/:id', isAuthenticated, async (req, res, next) => {
    try {
        await Bag.findByIdAndUpdate(
            req.params.id,
            {
                model: req.body.model,
                style_number: req.body.style_number,
                colour: req.body.colour,
                price: req.body.price,
                rating: req.body.rating
            },
            { runValidators: true }
        );

        res.redirect('/bags/coach');
    } catch (err) {
        next(err);
    }
});

/* DELETE */

// Delete a bag
router.get('/delete/:id', isAuthenticated, async (req, res, next) => {
    try {
        await Bag.findByIdAndDelete(req.params.id);
        res.redirect('/bags/coach');
    } catch (err) {
        next(err);
    }
});

module.exports = router;
