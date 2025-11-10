
const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware');
const NoteModel = require('../models/note.model');

const noteRouter = express.Router();

//  POST /notes → Create a new note (only for logged-in users).

noteRouter.post('/', authMiddleware, async (req, res) => {

    const newNote = req.body;

    try {

        const userId = req.user;

        await NoteModel.create({ ...newNote, createdBy: userId });

        res.status(201).json({ msg: `Note added into system ! ` })

    } catch (err) {

        res.status(500).json({ msg: `Error on Add note router : ${err.message}` })

    }
});

//  PUT /notes/:id → Update only self-created notes.

noteRouter.put('/:id', authMiddleware, async (req, res) => {

    const { id } = req.params;
    const updateNote = req.body;
    const userId = req.user;

    try {
        // console.log(userId)
        const targetNote = await NoteModel.findOneAndUpdate({ _id: id, createdBy: userId }, { $set: updateNote }, { new: true });

        if (!targetNote) {
            return res.status(404).json({ msg: "Note not found" })
        }



        await targetNote.save();


        res.status(200).json({ msg: `Note update ! `, targetNote })

    } catch (err) {

        res.status(500).json({ msg: `Error on update note router : ${err.message}` })

    }
});

// DELETE /notes/:id → Delete only self-created notes.

noteRouter.delete('/:id', authMiddleware, async (req, res) => {

    const userId = req.user;
    const { id } = req.params;

    try {

        const note = await NoteModel.findById(id);

        if (!note) {
            return res.status(404).json({ msg: "Note not found" })
        }

        if (note.createdBy == userId) {
            await NoteModel.findByIdAndDelete(id);
            return res.status(200).json({ msg: `Note deleted ` })
        } else {

            return res.status(403).json({ msg: `Yoy are not authorized to deleted ` })

        }


    } catch (err) {

        res.status(500).json({ msg: `Error on Add note router : ${err.message}` })

    }
});


//  GET /notes → Fetch only the notes created by the logged-in user.


noteRouter.get('/', authMiddleware, async (req, res) => {

    const userId = req.user;


    try {

        const note = await NoteModel.find({ createdBy: userId });

        if (!note) {
            return res.status(404).json({ msg: "Note not found" })
        }



        return res.status(202).json({ note })




    } catch (err) {

        res.status(500).json({ msg: `Error on Add note router : ${err.message}` })

    }
});








module.exports = noteRouter;