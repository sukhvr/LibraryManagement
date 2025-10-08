const mongoose = require('mongoose')

const bookSchema   = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    isbn :{ 
        type:String,
        // required :true
    },
    publish_year:{
        type:String,
    },
    edition:{
        type:String
    },
    category_id:{} ,
    issued: {type:Boolean, default: false},
    publisher_id :{},
    total_copies :{type: Number},
    available_copies:{type:Number}
})

const Book= mongoose.model('Book',bookSchema)
module.exports= Book;