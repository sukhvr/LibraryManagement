const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require("express-validator")
const { sendMail } = require("../../helper/mailService");
const Member = require('../../models/member.model');


async function register(req, res, next) {
    try {

        const { name, email, password, phone, address, cc, bcc } = req.body;

        const error = validationResult(req);
        if (!error.isEmpty()) {
            return res.status(400).json({ errors: error.array() })
        }
        const emailExists = await Member.findOne({ email: email });
        if (emailExists) {
            return res.status(400).send({ message: "Email already exists" })
        }
        const salt = await bcrypt.genSalt(10);
        const hashpassword = await bcrypt.hash(password, salt);

        const newMember = await Member.create({
            name,
            email,
            password: hashpassword,
            phone,
            address
        })
        console.log("Added=>", newMember);

        await sendMail(email, "Welcome to Our App",
            `<h1>Hello ${name},</h1><p>Thanks for signing up!</p>`, cc, bcc);


        res.status(201).json({ message: `${name} your account has been created successfully` })
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}
async function login(req, res) {
    try {
        const { email, password } = req.body;
        const existedMember = await Member.findOne({ email })

        if (!existedMember) {
            return res.status(400).send('Invalid credentials');
        }
        const isMatch = await bcrypt.compare(password, existedMember.password);
        if (!isMatch) {
            return res.status(400).send('Invalid credentials');
        }
        //token create
        const token = jwt.sign({ id: existedMember._id }, '123');
        console.log("token", token)

        res.status(200).send({ token });
    }
    catch (err) {
        return res.status(400).json({ error: err.message })
    }
}


module.exports = { register, login }