const express = require('express')
const Labrarian = require('../../models/labrarian.model')

async function labrarianList(req,res,next){
    try{
        const page = parseInt(req.query.page);
        const limit = parseInt(req.query.limit);
        const skip = (page-1)*limit;
        const list = await Labrarian.find().select("-password").skip(skip).limit(limit);
        const totalDocs = await Labrarian.countDocuments();
        const totalPages = Math.ceil(totalDocs / limit) 
        return res.status(200).json({list,totalDocs,totalPages})
    }
    catch(err)
    {
        return res.status(400).json({error:err.message})
    }
}
async function addLabrarian(req,res){
    try{
        const {name,email,password,phone,role} = req.body;
        const newLabrarian = await Labrarian.create({
            name,email,password,phone,role
        })
        return res.status(201).json({message:"Librarian added", newLabrarian})
    }
    catch(err)
    {
        return res.status(400).json({error:err.message})
    }
}
async function updateLabrarian(req,res,next){
    try{
        const updated=await Labrarian.findByIdAndUpdate(req.params.id, req.body, {new:true})
        return res.status(200).json({message:"Labrarian updated", updated})
    }
    catch(err)
    {
        return res.status(400).json({error :err.message })
    }
}
async function deleteLabrarian(req,res,next){
    try{
        await Labrarian.findByIdAndDelete(req.params.id)
        return res.status(200).json({message:"Labrarian deleted"})
    }
    catch(err)
    {
        return res.status(400).json({error :err.message })
    }
}

module.exports = {addLabrarian,updateLabrarian,deleteLabrarian,labrarianList}