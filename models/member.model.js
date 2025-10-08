const mongoose = require('mongoose')

const memberSchema = new mongoose.Schema({
    name: {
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
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    membership_date: {
        type: Date
        
    },
    membership_type:{
        type: String
    }

},{timestamps:true})



const Member = mongoose.model('Member',memberSchema);
module.exports = Member;

