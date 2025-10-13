const express = require('express');
const { bookList, addBook, updateBook, deleteBook, availableBooks } = require('./book.controller');
const bookRouter = express.Router();


bookRouter.get('/list', bookList);
bookRouter.post('/add', addBook );
bookRouter.put('/update/:id', updateBook);
bookRouter.delete('/delete/:id',deleteBook);
bookRouter.get('/available', availableBooks);

module.exports = bookRouter;