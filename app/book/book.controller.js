const express = require('express')
const { default: mongoose } = require('mongoose');
const Book = require('../../models/book.model')


async function addBook(req,res){
    try{
        const{title,isbn,publish_year,edition,category,publisher_id,total_copies,available_copies}= req.body;
        const existingBook = await Book.findOne({title})
        if(existingBook)
        {
            return res.status(400).json({message:"Book already exists"})
        }
        const newbook = await Book.create({
            title,
            isbn,
            publish_year,
            edition,
            category,
            publisher_id,
            total_copies,
            available_copies
        })
        return res.status(201).json({message: "Book added successfully",newbook})
    }
    catch(err)
    {
        return res.status(400).json({error : err.message})
    }
}
async function bookList(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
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
async function availableBooks(req,res){
    try{

        const page = parseInt(req.query.page)||1;
        const limit = parseInt(req.query.limit)||10;
        const skip = (page-1)*limit;
        const query = {isBorrowed : false};
        const searchkey = req.query.q||'';
         if(searchkey){
            query.title = {$regex: searchkey, $options:'i'};
        }
         const availableBooks = await Book.find(query).skip(skip).limit(limit).lean();
        //const availableBooks = await Book.find({isBorrowed:false},{title:{$regex:searchkey,$options: 'i'}}).skip(skip).limit(limit).lean()
        const totalbooks = await Book.countDocuments(query);
        return res.status(200).json({message:"Available books", total:availableBooks.length ,currentPage:page, totalPages:Math.ceil(totalbooks/limit) ,data:availableBooks})
    }
    catch(err)
    {
        return res.status(400).json({error:err.message})
    }
}
module.exports = { addBook,bookList, updateBook, deleteBook,availableBooks}

