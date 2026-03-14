import expess from "express"
import {body} from "express-validator"
import { getCaptainProfile, loginCaptain, logoutCaptain, registerCaptain } from "../controllers/captain.controller.js"
import { authCaptain } from "../middlewares/auth.middleware.js"
const router = expess.Router()


router.post("/register", [
    body("email").isEmail().withMessage("Invalid Email"),
    body("fullname.firstname").isLength({min: 3}).withMessage("First name must be at least 3 characters long"),
    body("password").isLength({min: 6}).withMessage("password must be atleast 3 characters long"),
    body("vehicle.color").isLength({min: 3}).withMessage("Color must beat least 3 characters long"),
    body("vehicle.plate").isLength({min: 3}).withMessage("Plate must beat least 3 characters long"),
    body("vehicle.capacity").isInt({min: 3}).withMessage("Capacity must beat least 1"),
    body("vehicle.vehicleType").isIn(["car", "motercycle", "auto"]).withMessage("Invalid vehicle type"),
], registerCaptain)


router.post("/login", [
    body("email").isEmail().withMessage("Invalid Email"),
    body("password").isLength({min: 6}).withMessage("password must be atleast 6 characters long")
], loginCaptain)


router.get("/profile", authCaptain, getCaptainProfile)


router.get("/logout", authCaptain, logoutCaptain)

export default router