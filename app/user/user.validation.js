const { body } = require('express-validator');

const librarianValidationRules = [
  body('name')
    .isLength({ min: 3 })
    .withMessage('Name must be at least three characters long'),

  body('email')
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

module.exports = librarianValidationRules;
