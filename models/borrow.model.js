const mongoose = require('mongoose');


const borrowSchema = new mongoose.Schema({
    book_id: {
        _id: mongoose.Schema.Types.ObjectId,
        ref: 'Book'
    },
    member_id: {
        _id: mongoose.Schema.Types.ObjectId,
        ref: 'Member'
    },
    labrarian_id: {
        _id: mongoose.Schema.Types.ObjectId,
        ref: 'Labrarian'
    },
    borrow_date: { type: Date },
    due_date: { type: Date },
    return_date: { type: Date }
})

const Borrow = mongoose.Schema('Borrow', borrowSchema);
module.exports = Author;