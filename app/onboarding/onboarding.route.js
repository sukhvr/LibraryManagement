// router 
const express = require('express');
const { register,login } = require('../onboarding/onboarding.controller');
const onboardingRouter =  express.Router();

onboardingRouter.post('/register', register)
onboardingRouter.get('/login', login)

module.exports = onboardingRouter;