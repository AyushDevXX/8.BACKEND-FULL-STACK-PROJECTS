import express from "express"
import { getProfile, googleLogin } from "../controllers/userController.js"
import { authMiddleware } from "../middlewares/protection.js"

const router = express.Router()

router.get("/google", googleLogin)

router.get("/me", authMiddleware, getProfile)

export default router 