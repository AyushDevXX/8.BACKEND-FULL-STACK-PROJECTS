import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser";
import userRoutes from './routes/userRoutes.js'
import videoRoutes from "./routes/videoRoutes.js"
import { connectDB } from "./utils/features.js";

dotenv.config()

const uri = process.env.DB_STRING

connectDB(uri)

const app = express();

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(cookieParser()) 

// register routes here
app.use("/api/user", userRoutes)
app.use("/api/video", videoRoutes)


app.get("/", (req, res) => {
    res.send("hello world")
})

const port = 3000;
app.listen(port, () => {
    console.log(`The server is running on port ${port}`);
});

