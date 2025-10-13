const express = require('express');
const { borrowedBookList,borrowedBooksByUser, bookIssue  } = require('./borrow.controller');
const borrowRouter = express.Router();


borrowRouter.get('/list',borrowedBookList);
borrowRouter.get('/userborrowbooks/:id', borrowedBooksByUser );
borrowRouter.get('/bookissue',bookIssue)

module.exports = borrowRouter;