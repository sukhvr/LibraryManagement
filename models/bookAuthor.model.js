const mongoose = require('mongoose')

const bookAuthorSchema =new mongoose.Schema({
    book_Id:{},author_id:{}
})
const BookAuthor = mongoose.model('BOokAuthor',bookAuthorSchema);
module.export = BookAuthor;