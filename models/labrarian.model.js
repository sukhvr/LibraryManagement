const mongoose  = require('mongoose');


const labrarianSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
     },
    email:{
        type:String,
        required :true
    },
     password: {
        type: String,
        required: true
    },
    phone :{
        type :String,
        required :true
    },
    role :{
        type:String,
        // required :true
    }

},{timeseries:true})

const Labrarian = mongoose.model('Labrarian',labrarianSchema)
module.exports = Labrarian;