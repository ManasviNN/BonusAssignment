
let mongoose = require('mongoose');
let passportLocalMongoose = require('passport-local-mongoose').default;

let User = mongoose.Schema({
    username: {
        type: String,
        default: "",
        trim: true,
        required: "Username is required"
    },
    displayName: {
        type: String,
        default: "",
        trim: true,
        required: "DisplayName is required"
    },
    email: {
    type: String,
    default: "",
    trim: true
},
    googleId: {
        type: String,
        default: null
    },
    githubId: {
    type: String,
    default: null
    },
    created: {
        type: Date,
        default: Date.now
    },
    updated: {
        type: Date,
        default: Date.now
    }
}, {
    collection: 'user'
});

let options = {
    MissingPasswordError: 'Wrong/Missing Password'
};

User.plugin(passportLocalMongoose, options);

module.exports.User = mongoose.model('User', User);
