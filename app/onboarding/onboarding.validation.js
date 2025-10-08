const { body } = require('express-validator');


const loginValidationRules = [
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Invalid email format'),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Minimum length of password is 6')
];


const signupValidationRules = [
  body('name')
    .isLength({ min: 5 })
    .withMessage('Name must be at least five characters long'),

  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Invalid email format'),

  body('password')
    .notEmpty()
    .isLength({ min: 6 })
    .withMessage('Minimum length of password is 6'),

  body('gender')
    .notEmpty()
    .withMessage('Please select gender'),

  body('phone')
    .notEmpty()
    .isLength({ min: 10, max: 10 })
    .withMessage('Phone number must be exactly 10 digits')
];


module.exports={loginValidationRules,signupValidationRules}