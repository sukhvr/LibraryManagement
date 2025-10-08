const express = require('express')
const { default: mongoose } = require('mongoose');
const Author = require('../../models/author.model');


async function addAuthor(req,res){
    try{
        const{name,bio}= req.body;
        const newAuthor = await Author.create({
            name, bio
        })
        return res.status(201).json({message: "Author added",newAuthor})
    }
    catch(err)
    {
        return res.status(400).json({error : err.message})
    }
}


async function authorList(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;
        const authorlist = await Author.find().select("-password").skip(skip).limit(limit);
        const totalDocs = await Author.countDocuments();
        const totalPages = Math.ceil(totalDocs / limit);

        return res.status(200).json({
            page,
            limit,
            totalDocs,
            totalPages,
            authorlist
        });
    }
    catch (err) {
        return res.status(500).json({ error: err.message });
    }
}
async function updateAuthor(req, res) {
    try {
        const updated = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true });
        return res.json(updated)
    }
    catch (err) {
        return res.status(500).json({ error: err.message })
    }
}
async function deleteAuthor(req, res) {
    try {
        await Member.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Author Deleted" })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}
module.exports = { addAuthor,authorList, updateAuthor, deleteAuthor }

