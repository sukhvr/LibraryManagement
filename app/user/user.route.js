const express = require('express');
const { userList, addUser, updateUser, deleteUser, activeUsers } = require('./user.controller');
const userRouter = express.Router();



userRouter.get('/list',userList)
userRouter.get('/adduser',addUser)
userRouter.get('/updateuser/:id',updateUser)
userRouter.get('/delete/:id',deleteUser)
userRouter.get ('/active',activeUsers)

module.exports = userRouter;