import mongoose from "mongoose";

export const connectDB = async (url) => {
    try {
        const conn = await mongoose.connect(url)
        console.log(`connected to database ${conn.connections[0].name}`)
    } catch (error) {
        console.log(`DB connection error ${error.message}`)
    }
}