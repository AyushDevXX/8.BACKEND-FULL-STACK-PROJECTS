import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        const conn = await mongoose.connect(process.env.DB_URL)

        console.log(`connected to mongoDB ${conn.connection.name} with host ${conn.connection.host}`)
    } catch (error) {
        console.log(error.message)
    }
}

export {
    connectDB
}