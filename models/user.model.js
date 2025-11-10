
const mongoose = require('mongoose');
var validator = require("email-validator");


const userSchema = new mongoose.Schema({

    name : {type : String, required : true, minlength : 3},
    email : {
        type : String,
        required : true,
        unique : true,
        validate: {  //  email validator
            validator: (value) => validator.validate(value),
            message: "Invalid Email Address"
        } //   validator
    },
    password : {
        type : String, required : true
    }

});

const UserModel = mongoose.model("userData", userSchema);

module.exports = UserModel;