import userModel from "../models/user.models.js";
import bcrypt from "bcrypt"
import jwt, { decode } from "jsonwebtoken"
import blacklistTokenModel from "../models/blacklistToken.model.js";
import captainModel from "../models/captain.model.js";


export const authUser = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

        if (!token) return res.status(401).json({ message: "Unauthorized" })

        const isBlacklisted = await blacklistTokenModel.findOne({token: token})

        if (isBlacklisted) return res.status(401).json({message: "Unauthorized"})

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(decoded._id)

        if (!user) return res.status(404).json({ message: "User not found" })

        req.user = user

        return next()

    } catch (error) {
        return res.status(500).json({ message: "Unauthorized" })
    }
}

export const authCaptain = async(req, res, next) =>{
    try {
        const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

        if(!token){
            return res.status(401).json({message: "Unauthorized" })
        }

        // console.log(token);
        const isBlacklisted = await blacklistTokenModel.findOne({token})

        if(isBlacklisted){
            return res.status(401).json({message: "Unauthorized" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const captain = await captainModel.findById(decoded._id)

        req.captain = captain 
        next()
    } catch (error) {
        return res.status(500).json({ message: "Unauthorized" })
    }
}