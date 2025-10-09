const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum:['Admin','User'],
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    emailVerified: {
        type: Boolean,
        default: false
    },
    status: {
        type: Boolean,
        // required: true,
        default: true
    },
    membership_date: {
        type: Date

    },
    membership_type: {
        type: String
    }

}, { timestamps: true })



const User = mongoose.model('User', userSchema);
module.exports = User;

