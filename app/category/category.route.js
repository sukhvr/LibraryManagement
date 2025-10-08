const express = require('express');
const { addCategory, categoryList, updateCategory, deleteCategory } = require('./category.controller');
const categoryRouter= express.Router();


categoryRouter.get('/list', categoryList);
categoryRouter.post('/add', addCategory);
categoryRouter.put('/update/:id', updateCategory);
categoryRouter.get('/delete/:id', deleteCategory);

module.exports = categoryRouter;