import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import authRouter from "./routes/userRoutes.js"
import { connectDB } from "./models/dbConn.js"

const PORT = process.env.PORT || 8080 

const app = express()

connectDB()

app.use(cors())
app.use(express.json())


app.get("/", (req, res, next)=>{
    res.send("Hello, World!")
})

app.use("/user/auth", authRouter)

app.listen(PORT, ()=>{   
    console.log(`Server is running on port ${PORT}`)
})
