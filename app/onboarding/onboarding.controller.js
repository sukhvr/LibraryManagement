const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require("express-validator")
const { sendMail } = require("../../helper/mailService");
const User = require('../../models/User.model');
const UserTokenModel = require('../../models/userToken.model');
const { token } = require('morgan');
const crypto = require("crypto");



async function register(req, res, next) {
    try {

        const { name, gender, email, password, role, phone, address, cc, bcc } = req.body;

        const error = validationResult(req);
        if (!error.isEmpty()) {
            return res.status(400).json({ errors: error.array() })
        }
        const emailExists = await User.findOne({ email: email });
        if (emailExists) {
            return res.status(400).send({ message: "Email already exists" })
        }
        const salt = await bcrypt.genSalt(10);
        const hashpassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            name,
            gender,
            email,
            password: hashpassword,
            role,
            phone,
            address,
            emailVerified: false

        })

        const token = crypto.randomBytes(32).toString("hex");
        const hashtoken = crypto.createHash('sha256').update(token).digest("hex");
        await UserTokenModel.create({
            userId: newUser._id,
            token: hashtoken,
            Type:"signup",
            expiresAt: Date.now() + 36000
        })
        const verifyLink = `http://localhost:3000/verify/${token}`;


        await sendMail(email, "Verify your email",
            `<h1>Hello ${name},</h1><p>click below to verify your email:</p><a href="${verifyLink}>${verifyLink}</a>`, cc, bcc);

        console.log("Added=>", newUser);

        res.status(201).json({ message: `${name} your account has been created successfully` })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

async function login(req, res) {
    try {
        const { email, password, role } = req.body;
        const userExists = await User.findOne({ email })

        if (!userExists) {
            return res.status(400).send('Invalid credentials');
        }
        const isMatch = await bcrypt.compare(password, userExists.password);
        if (!isMatch) {
            return res.status(400).send('Invalid credentials');
        }
        //token create
        const token = jwt.sign({ id: userExists._id }, '123');
        console.log("token", token)

        res.status(200).send({ token });
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

async function verifyEmail(req, res, next) {
    try {
        const { token } = req.params;
        const hashtoken = crypto.createHash('sha256').update(token).digest("hex");
        const tokenDoc = await UserTokenModel.findOne({ token: hashtoken, Type: "signup" })
        if (!tokenDoc) {
            return res.status(400).json({ message: "Invalid or expired token" });
        }
        if (tokenDoc.expiresAt < Date.now()) {
            await UserTokenModel.deleteOne({ _id: tokenDoc._id });
            return res.status(400).json({ message: "Token expired" });
        }
        await User.updateOne({ _id: tokenDoc.userId },
            { $set: { emailVerified: true } });

        await UserTokenModel.deleteOne({ _id: tokenDoc._id });
        return res.status(200).json({ message: "Email verified successfully" });

    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
}

async function forgetPassword(req,res,next) {
    try{
        const{email} = req.body;
        const user = await User.findOne({email});
        if(!user || user.emailVerified === false)
        {
            return res.status(400).json({message:"User is not exists"})
        }

        const token = crypto.randomBytes(32).toString("hex")
        const hashtoken = crypto.createHash('sha256').update(token).digest("hex")

        await UserTokenModel.create({
            userId:user._id,
            Type:"resetpassword",
            token:hashtoken,
            expiresAt:Date.now()+36000 
        })
        const resetLink = `http://localhost:3000/reset-password/${token}`
        await sendMail(
            email,"Reset your password",
            `<p>click the link below to reset your password:</p><a href = ${resetLink}>${resetLink}</a>`
        )
        return res.status(200).json({
            message: "Reset password link has been sent to your email",
            resetLink
        })

    }
    catch(err)
    {
        return res.status(400).json({error:err.message})
    }
    
} 
async function resetpassword (req,res) {
    try{
        const {password,confirmPassword,token}=req.body;

         if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" });
        }
        const tokenDoc = await UserTokenModel.findOne({token})
        if(!tokenDoc)
        {
            return res.status(400).json({message:"Invalid or token expired "})
        }
        const salt = await bcrypt.genSalt(10);
        const hashpassword = await bcrypt.hash(password,salt);
        await User.updateOne(
            {_id: tokenDoc.userId},{$set :{password:hashpassword}
        })
         await UserTokenModel.deleteOne({ token });
        return res.status(200).json({ message: "Password reset successfully" });
    }
    catch(err)
    {
        res.status(400).json({error:err.message})
    }
    
}
module.exports = { register, login, verifyEmail,forgetPassword,resetpassword}