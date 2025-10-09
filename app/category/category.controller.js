const mongoose = require('mongoose');
const Category = require('../../models/category.model');



async function addCategory(req, res) {
    try {
        const { category_code, category_name } = req.body;
        const category = await Category.create({ category_code, category_name });
        return res.status(201).json({ message: "Category added", category });
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }

}
async function categoryList(req, res) {
    try {
        const list = await Category.find()
        return res.status(200).json({ message: "Category list", list })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }

}
async function updateCategory(req, res) {
    try {
        const updated = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true })
        return res.status.json({ message: "Category updated", updated })
    }
    catch (err) {
        return res.status(400).json({error: err.message})
    }
}
async function deleteCategory(req,res)
{
    try{
        const deleted = await Category.findByIdAndDelete(req.params.id)
        return res.status.json({ message: "Category deleted", deleted })
    }
    catch(err)
    {
        return res.status(400).json({error: err.message}) 
    }
}
module.exports = { addCategory, categoryList ,updateCategory,deleteCategory}