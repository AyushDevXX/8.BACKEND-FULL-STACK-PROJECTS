import userModel from "../models/user.models.js";
import { createUser } from "../services/user.services.js";
import { validationResult } from "express-validator";
import blacklistTokenModel from "../models/blacklistToken.model.js";

// function for register the user
export const registerUser = async (req, res, next) => {

    try {
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { fullname, email, password } = req.body

        const isUserAlreadyExists = await userModel.findOne({email: email})
 
        if(isUserAlreadyExists){
            return res.status(400).json({ message: "User already exists" })
        }

        const hashedPassword = await userModel.hashPassword(password)

        const user = await createUser({
            firstname: fullname.firstname,
            lastname: fullname.lastname,
            email,
            password: hashedPassword
        })

        const token = user.generateAuthToken()

        return res.status(201).json({ token, user })
    } catch (error) {
        return res.status(501).json({success: false, message: error.message})
    }

}


// function for login the user
export const loginUser = async (req, res, next) => {

    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body

    const user = await userModel.findOne({ email }).select("+password")

    if (!user) {
        return res.status(401).json({ message: "Invalid Email or Password" })
    }

    const ismatch = await user.comparePassword(password)

    if (!ismatch) {
        return res.status(401).json({ message: "Invalid Email or Password" })
    }

    const token = user.generateAuthToken()

    res.cookie("token", token)

    res.status(200).json({ token, user })

}

// function for getting the logged in user profile
export const getUserProfile = async(req, res)=>{
    try {
        return res.status(200).json(req.user)
    } catch (error) {
        console.log(error)
    }
}

// function for logging out the user
export const logoutUser = async(req, res, next)=>{
    try {
        res.clearCookie("token")

        const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

        await blacklistTokenModel.create({token})

        res.status(200).json({message: "logged Out"})
    } catch (error) {
        console.log(error)
    }
}