//Import express, initialize router, and load mongoose
let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../config/db');
let Bagg = require('../models/coach');
let userModel = require('../models/user');
let User = userModel.User;
router.get('/login', async(req, res, next) => {
if(!req.user){
    res.render('Auth/login',{
        title:'Login',
        message:req.flash('loginMessage'),
        displayName: req.user ? req.user.displayName:''

    })
}
else{
    return res.redirect('/coach');
}
})

//Connecting the router with the model
let Bag = require('../models/coach');

/*Create Operation*/
//Get Operation
router.get('/add', async(req, res, next) => {
    try{
        res.render('bags/add',{
            title: 'Add Bag',
        });
    }
    catch(err){
        console.log(err);
        res.render('bags/add', {
            error: 'Error on Server'
        })

    }});

//Post Operation - Saves a new bag to the database
router.post('/add', async(req, res, next) => {
    try{
        let newBag = Bag ({
            "model":req.body.model,
            "style_number":req.body.style_number,
            "colour":req.body.colour,
            "price":req.body.price,
            "rating":req.body.rating
        });
        Bag.create(newBag).then(() => {
            res.redirect('/bags/coach')
        });
    }
    catch(err){
        console.log(err);
        res.render('bags/add', {
            error: 'Error on Server'
        })

    }
});


/*Read Operation*/
//Displays all bags and their information on the catalog page
router.get('/coach', async(req, res, next) => {
    try{
        const Baglist = await Bag.find();
        res.render('bags/coach',{
            title: 'Coach Bags',
            Baglist: Baglist
        });
    }
    catch(err){
        console.log(err);
        res.render('bags/coach', {
            error: 'Error on Server'
        })

    }
})

/*Update Operation*/
//Takes an existing bag and adds it into the Edit form by ID
router.get('/edit/:id', async(req, res, next) => {
    try{
        //Extracts bag ID and then looks up the matching bag
        const id = req.params.id;
        const EditBag = await Bag.findById(id);
        res.render('bags/edit',{
            title: 'Edit Bag',
            Bag: EditBag
        });
    }
    catch(err){
        console.log(err);
        next(err);
    }
});
    /*Post Operation*/
    //Saves edits for an existing bag - given its ID
router.post('/edit/:id', async(req, res, next) => {

    try{
        let id = req.params.id;
        let updatedBag = Bag ({
            "_id":id,
            "model":req.body.model,
            "style_number":req.body.style_number,
            "colour":req.body.colour,
            "price":req.body.price,
            "rating":req.body.rating
        });
        //Updates the entry in MongoDB and then goes back to Bag listing page
        Bag.findByIdAndUpdate(id, updatedBag).then(()=>{
            res.redirect('/bags/coach')
        })
    }
    catch(err){
        res.render('bags/coach', {
            error: 'Error on Server'
        })
    }
});


/*Delete Operation*/
//Deletes the bag by the ID
router.get('/delete/:id', async(req, res, next) => {
    try{
        let id = req.params.id;
        Bag.deleteOne({_id:id}).then(()=>{
            res.redirect('/bags/coach')
        })
        
    }
    catch(err){
        res.render('bags/coach', {
            error: 'Error on Server'
        })
    }
});


module.exports = router;