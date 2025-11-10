
const mongoose = require('mongoose');
require('dotenv').config();

const connectDataBase = async () => {

    try {

        await mongoose.connect(process.env.MONGO_URL);

        console.log("Data Base successfully connected ! ")

    } catch (err) {

        console.log(`Data Base connection issue : ${err.message}`)

    }

};



module.exports = connectDataBase;