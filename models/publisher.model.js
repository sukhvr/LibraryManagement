const mongoose  = require('mongoose');


const publisherSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
     },
    phone :{
        type :String,
        required :true
    },
    address:{
        type:String
    },
    contact:{
        type:String
    }

},{timeseries:true})

const Publisher = mongoose.model('Publisher',publisherSchema)
module.exports = Publisher;