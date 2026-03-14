const express = require("express");
const app = express();
require("dotenv").config();
require("./Models/db")
const PORT = process.env.PORT || 3000;
const TaskRouter = require("./Routes/TaskRouter");
const bodyParser = require("body-parser");
const cors = require("cors");


app.use(bodyParser.json());
app.use(cors());



app.get("/", (req, res)=>{
    res.send("Hello from the server");
})

app.use("/tasks", TaskRouter)

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})