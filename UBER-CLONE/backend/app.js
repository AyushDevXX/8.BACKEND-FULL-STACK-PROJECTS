import dotenv from "dotenv"
dotenv.config()
import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import {connectToDb} from "./db/db.js"
import userRoutes from "./routes/user.routes.js"
import captainRoutes from "./routes/captain.routes.js"


connectToDb()
const app = express()

app.use(cors())
app.use(express.json())
app.use(cookieParser())

app.use("/users", userRoutes)
app.use("/captains", captainRoutes)

app.get("/", (req, res)=>{
    res.send("hello world")
})

export {
    app
}