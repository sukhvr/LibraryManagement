
const express = require('express');
const { register,login, verifyEmail, forgetPassword, resetpassword } = require('../onboarding/onboarding.controller');
const {loginValidationRules, signupValidationRules } = require('./onboarding.validation');
const onboardingRouter =  express.Router();

onboardingRouter.post('/register',[signupValidationRules],register)
onboardingRouter.get('/login', [loginValidationRules], login)
onboardingRouter.get('/verifyemail/:token',verifyEmail)
onboardingRouter.post('/forgetpassword',forgetPassword);
onboardingRouter.post('/resetpassword',resetpassword)


module.exports = onboardingRouter;