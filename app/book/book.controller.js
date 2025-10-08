const express = require('express')
const { default: mongoose } = require('mongoose');
const Book = require('../../models/book.model')


async function addBook(req,res){
    try{
        const{title,isbn,publish_year,edition,category_id,publisher_id,total_copies,available_copies}= req.body;
        const newbook = await Book.create({title,isbn,publish_year,edition,category_id,publisher_id,total_copies,available_copies})
        return res.status(201).json({message: "Book added",newbook})
    }
    catch(err)
    {
        return res.status(400).json({error : err.message})
    }
}


async function bookList(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;
        const booklist = await Book.find().skip(skip).limit(limit);
        const totalDocs = await Book.countDocuments();
        const totalPages = Math.ceil(totalDocs / limit);

        return res.status(200).json({
            page,
            limit,
            totalDocs,
            totalPages,
            booklist
        });
    }
    catch (err) {
        return res.status(500).json({ error: err.message });
    }
}
async function updateBook(req, res) {
    try {
        const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        return res.json(updated)
    }
    catch (err) {
        return res.status(500).json({ error: err.message })
    }
}
async function deleteBook(req, res) {
    try {
        await Book.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Book Deleted" })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}
module.exports = { addBook,bookList, updateBook, deleteBook }

