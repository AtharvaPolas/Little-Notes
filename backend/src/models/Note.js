import mongoose from 'mongoose'

const noteStructure = new mongoose.Schema(
    {
        title: {
            type:String,
            required: true
        },
        content: {
            type:String,
            required: true
        }
    },
    {
        timestamps: true
    }
)

const Note = mongoose.model("Note", noteStructure);

export default Note
