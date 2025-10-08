const mongoose =  require('mongoose');

const userTokenSchema = new mongoose.Schema({
    userId:{ 
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',required:true },
    Type:{
        type:String,
         enum:['signup','resetpassword'],
         required:true
        },
    token:{
        type:String,
        required:true
    },
    expiresAt:{
        type: Date,
        default : Date.now,
        expires :3600
        
    }  
},{timestamps:true})


const UserTokenModel =mongoose.model('UserTokenModel',userTokenSchema) 
module.exports =UserTokenModel;