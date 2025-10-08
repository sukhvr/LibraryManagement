const mongoose = require('mongoose');


const authorSchema = new mongoose.Schema({
    name:{
        type:String
    },
    bio:{ type:String}

})

const Author= mongoose.Schema('Author',authorSchema);
module.exports = Author;