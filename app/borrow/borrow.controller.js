const express = require('express')
const Borrow = require('../../models/borrow.model')
const User = require('../../models/User.model')
const Book = require('../../models/book.model')


async function borrowedBookList(req, res, next) {
    try {
        const borrowBooks = await Borrow.find()
            .populate('user_id', 'name email role')
            .populate('book_id', 'title category')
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
async function borrowedBooksByUser(req, res) {
    try {
        const { id } = req.params;
        // const user = await User.findOne({_id:id})
        const user = await User.findById(id)
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }
        const userbooks = await Borrow.aggregate([
            {
                $match: { user_id: user._id }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "user_id",
                    foreignField: "_id",
                    as: "userData"
                }
            }, { $unwind: "$userData" },
            {
                $lookup: {
                    from: "books",
                    localField: "book_id",
                    foreignField: "_id",
                    as: "bookData"

                }
            },

            { $unwind: "$bookData" },
            {
                $lookup:
                {
                    from: "categories",
                    localField: "bookData.category",
                    foreignField: "_id",
                    as: "categoryData"
                }
            },
            { $unwind: "$categoryData" },
            {
                $project: {
                    borrow_id: 1,
                    borrow_date: 1,
                    "userData.name": 1,
                    "userData.email": 1,
                    "userData.role": 1,
                    "bookData.title": 1,
                    "categoryData.category": 1
                }
            }

        ])
        // console.log("userBooks",userbooks)
        return res.status(200).json({ message: `${user.name}Issued books `, data: userbooks })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

async function bookIssue(req, res) {
    try {
        const { userId, bookId } = req.body;
        const user = await User.findById(userId)
        if (!user) {
            return res.status(400).json({ message: "User not exists" })
        }
        const book = await Book.findById(bookId);
        if (!book) {
            return res.status(400).json({ message: "Book not exists" })
        }
        if (book.isavailable <= 0) {
            return res.status(400).json({ message: "Book not available" })
        }

        const borrowDate = new Date();
        const dueDate = new Date();
        dueDate.setDate(borrowDate.getDate() + 14);

        const borrowbook = await Borrow.create({
            user_id: user._id,
            book_id: book._id,
            borrow_date: borrowDate,
            due_date: dueDate,
            return_date: null
        })
        book.available_copies -= 1;
        await book.save( {validateBeforeSave:false});
        return res.status(200).json({ message: "Book issued successfully", borrowbook })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

async function returnBook(req, res) {
    try {
        const { borrowId } = req.body;
        console.log("borrowId=", borrowId)
        const borrowRecord = await Borrow.findById(borrowId).populate('book_id')
        if (!borrowRecord) {
            return res.status(400).json({ message: "Borrow record not find" })
        }

        const returnDate = new Date();
        let latefee = 0;

        if (returnDate > borrowRecord.due_date) {
            const diffTime = Math.abs(returnDate - borrowRecord.due_date);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            latefee = diffDays * 10;
            console.log("latefee=",latefee)
        }

        borrowRecord.return_date = returnDate;
        borrowRecord.penalty = latefee;
        await borrowRecord.save();

        borrowRecord.retured = true;
        borrowRecord.book_id.available_copies += 1;
        await borrowRecord.book_id.save({validateBeforeSave:false});

        return res.status(200).json({
            message: latefee > 0 ? `Book returned late. Penalty: ₹${latefee}` : "Book returned on time",
            borrowRecord
        });


    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}
module.exports = { borrowedBookList, borrowedBooksByUser, bookIssue, returnBook }



