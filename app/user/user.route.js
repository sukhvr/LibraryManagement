const express = require('express');
const { userList, addUser, updateUser, deleteUser } = require('./user.controller');
const userRouter = express.Router();



userRouter.get('/userlist',userList)
userRouter.get('/adduser',addUser)
userRouter.get('/updateuser/:id',updateUser)
userRouter.get('/delete/:id',deleteUser)

module.exports = userRouter;