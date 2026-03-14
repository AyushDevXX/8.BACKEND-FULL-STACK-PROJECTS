import { oauth2client } from "../utils/googleClient.js"
import axios from "axios"
import userModel from "../models/userModel.js"
import jwt from "jsonwebtoken"

// controller for google login
export const googleLogin = async (req, res, next) => {
    try {
        const code = req.query.code
        // console.log("the code is ", code);

        const googleRes = await oauth2client.getToken(code)
        oauth2client.setCredentials(googleRes.tokens)

        const userRes = await axios.get(
            `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`
        )
        // console.log(userRes.data);

        const { name, email, picture } = userRes.data

        let user = await userModel.findOne({ email })

        if (!user) {
            user = await userModel.create({ name, email, image: picture })
        }

        const { _id } = user
        console.log(_id)

        const token = jwt.sign(
            { _id, email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_TIMEOUT },
        )

        return res.status(200).json({
            token,
            message: "success",
            user
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}


// function for getting my profile
export const getProfile = async (req, res, next) => {
    try {
        const userId = req.user._id
        const user = await userModel.findById(userId)
        if (!user) {
            return res.status(404).json({ success: false, message: "user not found" })
        }
        res.status(200).json({ success: true, user })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}