import Note from '../models/Note.js'

export async function getAllNotes(req, res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes", error);
        res.status(500).json({ message: "Server Error" });
    }
}

export async function getNoteById(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        res.status(200).json({ message: "Found the note", note });
    } catch (error) {
        console.error("Error in getANote", error);
        res.status(500).json({ message: "Server Error" });
    }
}

export async function createNote(req, res) {
    try {
        const {title, content} = req.body;
        const newNote = new Note({title, content});
        await newNote.save();
        res.status(201).json({ message: "Note created Successfully!" });
    } catch (error) {
        console.error("Error in createNote", error);
        res.status(500).json({ message: "Server Error" });
    }
}

export async function updateNote(req, res) {
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            {title, content},
            {
                new: true,

            }
        );
        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found!!" })
        }
        res.status(200).json({ message: "Note Updated Successfully!",updatedNote  });
    } catch (error) {
        console.error("Error in updateNote", error);
        res.status(500).json({ message: "Server Error" });
    }
}

export async function deleteNote(req, res) {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Note deleted Successfully!", deletedNote });
    } catch (error) {
        console.error("Error in deleteNote", error);
        res.status(500).json({ message: "Server Error" });
    }
}
