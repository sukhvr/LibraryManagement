const { body} = require('express-validator');



const loginValidationRules=[
    body('email').notEmpty().withMessage("Invalid Email"),
    body('password').isLength({min:6}).withMessage("minimum length is 6 ")
]

const memberValidationRules =[
    body('name').isLength({min:5}).withMessage("Name must be at least five character long"),
    body('email').notEmpty().withMessage("Invalid Email"),
    body('password', 'Minimun length of password is 6').notEmpty().isLength({min:6}),
    body('gender', 'select gender').notEmpty(),
    body('phone').notEmpty(),isLength(10)

]

module.exports={loginValidationRules,memberValidationRules}