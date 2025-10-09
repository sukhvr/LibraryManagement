const mongoose = require('mongoose');


const borrowSchema = new mongoose.Schema({
    book_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book'
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    borrow_date: { type: Date },
    due_date: { type: Date },
    return_date: { type: Date }
})

const Borrow = mongoose.model('Borrow', borrowSchema);
module.exports = Borrow;