
const express = require('express');
const { signupUser, loginUser } = require('../controllers/user.controller');
  
const app = express();

const userRouter = express.Router();


//  sign-up user

userRouter.post('/signup', signupUser)

//  login user

userRouter.post('/login', loginUser)

module.exports = userRouter;