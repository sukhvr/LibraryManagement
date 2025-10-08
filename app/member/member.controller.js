const express = require('express')
const { default: mongoose } = require('mongoose');
const Member = require('../../models/member.model');

async function memberList(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;
        const memberlist = await Member.find().select("-password").skip(skip).limit(limit);
        const totalDocs = await Member.countDocuments();
        const totalPages = Math.ceil(totalDocs / limit);

        return res.status(200).json({
            page,
            limit,
            totalDocs,
            totalPages,
            memberlist
        });
    }
    catch (err) {
        return res.status(500).json({ error: err.message });
    }
}
async function addMember(req,res){
    try{
        const{name,email,password,phone,address}= req.body;
        const newMember = await Member.create({name,email,password,phone,address })
        return res.status(201).json({message: "Member added",newMember})
    }
    catch(err)
    {
        return res.status(400).json({error : err.message})
    }
}

async function updateMember(req, res) {
    try {
        const updated = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true });
        return res.json(updated)
    }
    catch (err) {
        return res.status(500).json({ error: err.message })
    }
}
async function deleteMember(req, res) {
    try {
        await Member.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Member Deleted" })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

module.exports = {addMember,memberList, updateMember, deleteMember}