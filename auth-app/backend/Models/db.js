// Mongodb connection create kiya
const mongoose = require('mongoose');

const mongo_url = "mongodb://localhost:27017/auth-db"

mongoose.connect(mongo_url)
     .then(()=>{
        console.log("connected to mongodb...");
     })
     .catch((error)=>{
        console.log("error connecting to mongodb", error);
     })
