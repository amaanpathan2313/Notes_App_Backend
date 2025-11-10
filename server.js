
const express = require('express');
const connectDataBase = require('./configs/db.config');
const noteRouter = require('./routers/note.route');
const userRouter = require('./routers/user.route');
require('dotenv').config();
var cors = require('cors')


const app = express();

app.use(express.json());  //  Body parser middleware

app.use(cors());  //  it allow cross origin resources sharing :  middleware


connectDataBase();  // Data base connection function

const PORT = process.env.PORT || 3000;

app.get('/test', (req, res) => {
    try {
        res.status(200).json({msg : "I am test route"})
    } catch (error) {
        res.status(500).json({msg : "error occur on test route"})
    }
});

//  =========================================================================================================

app.use('/user', userRouter);

app.use('/note', noteRouter);


//  =========================================================================================================

app.use((req, res) => {
        res.status(404).json({msg : "404 page not found ! "})
});

app.listen(PORT, () => {
    console.log(`Server start on PORT ${PORT}`)
})