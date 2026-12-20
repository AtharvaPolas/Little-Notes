import express from 'express'
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js"
import dotenv from "dotenv"

const app = express();

dotenv.config();

const PORT  = process.env.PORT

connectDB();

app.use(express.json())

app.use('/notes', notesRoutes);

app.listen(PORT, () =>{
    console.log("server is runing on port", PORT)
});
