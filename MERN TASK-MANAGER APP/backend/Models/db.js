const mongoose = require("mongoose");

const DB_URL = "mongodb://localhost:27017/task-db"

mongoose.connect(DB_URL)
.then(()=>{
    console.log("Mongodb is Connected...");
}).catch((err)=>{
    console.log("Mongodb Connection Error ",err);
})