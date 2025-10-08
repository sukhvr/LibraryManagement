const express = require('express');
const { updateMember,memberList,deleteMember, addMember } = require('./member.controller');
const verifyToken = require('../../helper/privateMiddleware');
const memberRouter = express.Router();

memberRouter.get('/list',memberList);
memberRouter.post('/add',addMember);
memberRouter.put('/update/:id',updateMember);
memberRouter.delete('/delete/:id',deleteMember);



module.exports = memberRouter;