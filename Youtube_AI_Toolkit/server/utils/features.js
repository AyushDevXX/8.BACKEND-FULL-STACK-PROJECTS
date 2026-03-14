import mongoose from "mongoose"

export const connectDB = async (uri) => {
    try {
        const conn = await mongoose.connect(uri)
        console.log(`Connected to database ${conn.connection.name}`)
    } catch (error) {
        console.log(error)
    }
}
