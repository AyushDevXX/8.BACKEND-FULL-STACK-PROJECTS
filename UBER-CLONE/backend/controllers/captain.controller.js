import blacklistTokenModel from "../models/blacklistToken.model.js";
import captainModel from "../models/captain.model.js";
import { createCaptain } from "../services/captain.service.js";
import { validationResult } from "express-validator";


// function for registering the captain
export const registerCaptain = async(req, res, next)=>{

    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()});
    }

    const {fullname, email, password, vehicle} = req.body

    const isCaptainAlreadyExist = await captainModel.findOne({email})

    if(isCaptainAlreadyExist){
        return res.status(400).json({message: "Captain already exist with this email."})
    }

    const hashedPassword = await captainModel.hashPassword(password)

    const captain = await createCaptain({
        firstname: fullname.firstname,
        lastname: fullname.lastname,
        email: email,
        password: hashedPassword,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        vehicleType: vehicle.vehicleType
    })

    console.log(captain);

    const token = captain.generateAuthToken()

    res.status(201).json({token, captain}) 
}


// function for logging in the captain
export const loginCaptain = async(req, res, next) =>{

    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()});
    }

    const {email, password} = req.body

    console.log(`the email is ${email}`);
    console.log(`the password is ${password}`);

    const captain = await captainModel.findOne({email}).select("+password")

    if(!captain){
        return res.status(401).json({message: "Invalid email or password"})  
    }
    console.log(captain);
    // check if the password is correct
    const isMatch = await captain.comparePassword(password)

    if(!isMatch){
        return res.status(401).json({message: "Invalid email or password"})
    }

    const token = captain.generateAuthToken()

    res.cookie("token", token)

    res.status(200).json({token, captain})
} 


export const getCaptainProfile = async(req, res, next)=>{
    res.status(200).json({
        captain: req.captain
    })
}

export const logoutCaptain = async(req, res, next)=>{
    
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

    await blacklistTokenModel.create({token})

    res.clearCookie("token")

    res.status(200).json({message: "Logged out successfully"})
}



