const express = require('express');
const { borrowBookList, userBorrowBooks } = require('./borrow.controller');
const borrowRouter = express.Router();


borrowRouter.get('/list',borrowBookList);
borrowRouter.get('/userborrowbooks', userBorrowBooks);

module.exports = borrowRouter;