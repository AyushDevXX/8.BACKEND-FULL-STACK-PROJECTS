import mongoose from "mongoose";

const connectToDb = async()=>{

    try {

        const conn = await mongoose.connect(process.env.CONN_URI)

        console.log(`connected to database ${conn.connection.name} on host ${conn.connection.host}`)

    } catch (error) {
        console.log(error);
    }
}

export {
    connectToDb
}