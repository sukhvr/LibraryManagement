const express = require('express')
const User = require('../../models/User.model')

async function userList(req, res, next) {
    try {
        const page = parseInt(req.query.page);
        const limit = parseInt(req.query.limit);
        const skip = (page - 1) * limit;
        const list = await User.find().select("-password").skip(skip).limit(limit);
        const totalDocs = await User.countDocuments();
        const totalPages = Math.ceil(totalDocs / limit)
        return res.status(200).json({ list, totalDocs, totalPages })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}
async function addUser(req, res) {
    try {
        const { name, email, password, phone, role } = req.body;
        const newUser = await User.create({
            name, email, password, phone, role
        })
        return res.status(201).json({ message: "User added", newUser })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}
async function updateUser(req, res, next) {
    try {
        const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
        return res.status(200).json({ message: "User updated", updated })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}
async function deleteUser(req, res, next) {
    try {
        await User.findByIdAndDelete(req.params.id)
        return res.status(200).json({ message: "User deleted" })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

async function activeUsers(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const query = { status: true }
        const searchkey = req.query.q;
        if (searchkey) {
            query.status = { $regex: searchkey, $option: 'i' }
        }
        const activeusers = await User.find(query).select("-password").skip(skip).limit(limit).lean();
        // const availableUser = await User.find({status:true}).select("-password").skip(skip).limit(limit);

        return res.status(200).json({ message: "Active users", data: activeusers })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

module.exports = { addUser, updateUser, deleteUser, userList, activeUsers }