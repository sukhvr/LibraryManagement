const express = require('express')
const Borrow = require('../../models/borrow.model')
const User = require('../../models/User.model')
const Book = require('../../models/book.model')


async function borrowBookList(req, res, next) {
    try {
        const borrowBooks = await Borrow.find()
            .populate('user._id', 'name email role')
            .populate('book_id', 'title')
            .lean();
        if (!borrowBooks || borrowBooks.length === 0) {
            return res.status(400).json({ message: "No borrowed books found" })
        }
        res.status(200).json({ message: "Issued books", total: borrowBooks.length, data: borrowBooks })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}
// user issued books
async function userBorrowBooks(req, res) {
    try {
        const userbooks = await Borrow.aggregate([
            {
                $lookup: {
                    from: "users",
                    localField: "user_id",
                    foreignField: "_id",
                    as: "userData"
                }
            },
            {
                $lookup: {
                    from: "books",
                    localField: "book_id",
                    foreignField: "_id",
                    as: "bookData"

                }
            },
            {
                $project: {
                    borrow_id: 1,
                    borrow_date: 1,
                    "userData.name": 1,
                    "userData.email": 1,
                    "userData.role": 1,
                    "bookData.title": 1
                }
            }

        ])
        res.status(200).json({ message: "Issued books", data: userbooks })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}



module.exports = { borrowBookList, userBorrowBooks }



