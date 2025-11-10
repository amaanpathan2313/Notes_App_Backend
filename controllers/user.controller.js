
const UserModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const saltRounds = 10;
var jwt = require('jsonwebtoken');
require('dotenv').config();


//  sign-up user

const signupUser = async (req, res) => {

    const { name, email, password } = req.body;

    try {

        const user = await UserModel.findOne({ email });

        if (user) {
            return res.status(403).json({ msg: `${email} is already exist in system please use different email_id` })
        }

        bcrypt.hash(password, saltRounds, async function (err, hash) {
            // Store hash in your password DB.

            try {

                if (err) {

                    return res.status(500).json({ msg: `Error while password hashing : ${err.message}` })

                } else {
                    await UserModel.create({ name, email, password: hash });

                    res.status(201).json({ msg: `${name} you are successfully registered !` })
                }

            } catch (err) {

                return res.status(409).json({ msg: `${err.message}` })

            }
        });



    } catch (err) {

        res.status(500).json({ msg: `signup route error : ${err.message}` })

    }
};

//  login user

const loginUser = async (req, res) => {

    const { email, password } = req.body;

    try {

        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(403).json({ msg: `With this email : ${email} user not found in data base ! ` })
        }

        // Load hash from your password DB.
        const hash = user.password;
        bcrypt.compare(password, hash, function (err, result) {
            // result == true

            if (err) {
                return res.status(403).json({ msg: `${err.message}` })
            }

            if (result) {

                var token = jwt.sign({ userId: user._id }, process.env.JWT_TOKEN);


                return res.status(200).json({ name: `${user.name} `, token, msg: `${user.name} Login successful !` })

            } else {

                return res.status(403).json({ msg: `Wrong password ! ` })
            }

        });



    } catch (err) {

        res.status(500).json({ msg: `login route error : ${err.message}` })
       
    }
};

module.exports = { signupUser, loginUser };