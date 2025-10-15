const mongoose = require('mongoose');
const Category = require('./category.model');


const borrowSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:true
    },
    book_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book',
        required:true
    },
    borrow_date: {
        type: Date
    },
    due_date: {
        type: Date
    },
    return_date: {
        type: Date,
        default:null
    },
    retured:{
        type:Boolean,
        default:false
    },
    penalty:{
        type :Number,
        default : 0
    }
})

const Borrow = mongoose.model('Borrow', borrowSchema);
module.exports = Borrow;