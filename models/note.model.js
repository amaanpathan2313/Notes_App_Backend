
const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({

    title : {type : String, required : true},
    content : {type : String},
    createdBy : {type : mongoose.Schema.Types.ObjectId, ref : 'userData'},
    createdAt : {type : Date, default : Date.now()}

});


const NoteModel = mongoose.model("notes", noteSchema);


module.exports = NoteModel;