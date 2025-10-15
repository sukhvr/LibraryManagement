const express = require('express');
const { borrowedBookList,borrowedBooksByUser, bookIssue, returnBook  } = require('./borrow.controller');
const borrowRouter = express.Router();


borrowRouter.get('/list',borrowedBookList);
borrowRouter.get('/userborrowbooks/:id', borrowedBooksByUser );
borrowRouter.get('/issue',bookIssue)
borrowRouter.get('/return',returnBook)

module.exports = borrowRouter;