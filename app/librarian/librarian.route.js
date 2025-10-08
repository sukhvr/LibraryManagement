const express = require('express'); 
const { labrarianList, addLabrarian, updateLabrarian, deleteLabrarian } = require('./librarian.controller');
const librarianRouter = express.Router();



librarianRouter.get('/list', labrarianList);
librarianRouter.post('/add', addLabrarian);
librarianRouter.put('/update/:id', updateLabrarian);
librarianRouter.get('/delete/:id', deleteLabrarian);

module.exports = categoryRouter;