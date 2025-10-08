const express = require('express');
const { bookList, addBook, updateBook, deleteBook } = require('./book.controller');
const bookRouter = express.Router();


bookRouter.get('/list', bookList);
bookRouter.post('/add', addBook );
bookRouter.put('/update/:id', updateBook);
bookRouter.delete('/delete/:id',deleteBook);

module.exports = bookRouter;