import express from "express"
import { forgetPassMailer, getMyProfile, registerUser, resetPasswordHandler } from "../controllers/userController.js"
import { loginUser } from "../controllers/userController.js"
import { validateHandler, registerValidator, loginValidator } from "../lib/validators.js"
import { isAuthenticated, isLoggedOut } from "../middlewares/authMiddleware.js"

const router = express.Router()

router.post("/register", registerValidator(), validateHandler, registerUser)
router.post("/login", loginValidator(), validateHandler, loginUser)
router.get("/me", isAuthenticated, getMyProfile)

router.post('/forgot-password', isLoggedOut, forgetPassMailer); 
router.post('/reset-password/:token', isLoggedOut, resetPasswordHandler);



export default router