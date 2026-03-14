import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"
import { connectDB } from "./utils/DBconn.js"

dotenv.config()

const app = express()
const PORT = 3000

connectDB(process.env.DB_URL)

// middlewares
app.use(cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true
}));
app.use(cookieParser())
app.use(express.json())




app.get("/", (req, res)=>{
    res.json({message: "the sample route run success......"})
})

app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`)
})
