import mongoose from "mongoose";
import userModel from "../models/user.models.js";

export const createUser = async({firstname, lastname, email, password})=>{
    if(!firstname || !email || !password){
        throw new Error('Please fill in all fields');
    }

    const user = await userModel.create({
        fullname: {
            firstname,
            lastname
        },
        email,
        password
    })

    return user
}