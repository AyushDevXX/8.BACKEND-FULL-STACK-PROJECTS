import User from "../models/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
import crypto from "crypto"
import nodemailer from "nodemailer"


// user rigisteration(signup)
export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body
        const user = await User.findOne({ email: email })
        if (user) {
            return res.status(400).json({ success: false, message: "user already exists" })
        }

        const hashPassword = bcrypt.hashSync(password, 10)
        await User.create({ name: name, email: email, password: hashPassword })

        return res.status(201).json({ success: true, message: "user created successfully" })

    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error" })
    }
}


// user login
export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email: email })
        if (!user) {
            return res.status(409).json({ success: false, message: "user not exists" })
        }

        const isVerified = await bcrypt.compare(password, user.password);

        if (!isVerified) {
            return res.status(400).json({ success: false, message: "wrong email or password" })
        }
        const token = jwt.sign(
            { _id: user._id, email: user.email },
            process.env.SECRET_KEY,
            { expiresIn: "2h" }
        )

        const cookieOptions = {
            maxAge: 15 * 24 * 60 * 60 * 1000,
            sameSite: "none",
            httpOnly: true,
            secure: true
        }

        res.cookie("token", token, cookieOptions)

        return res.status(200).json({
            success: true,
            user: user,
            message: "Logged in successfully"
        })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal server error" })
    }
}

// getting the profile of logged in user
export const getMyProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user)
        if (!user) {
            res.status(400).json({ success: false, message: "user not exists." })
        }
        return res.status(200).json({ success: true, user: user })
    } catch (error) {
        res.status()
    }
}

// user logout handler
export const logoutUser = (req, res, next) => {
  try {
    // Clear the cookie named 'token'
    res.clearCookie('token', {
      httpOnly: true,  
      secure: true, 
      sameSite: 'none', 
      path: '/', 
    });

    return res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


// forgot password controller
export const forgetPassMailer = async (req, res) => {
    const { email } = req.body;

    console.log(req.body)
    try {
        const user = await User.findOne({ email });

        // Don't reveal if user exists or not (for security)
        if (!user) {
            return res.status(200).json({ success: false, message: 'If user exists, reset link sent.' });
        }

        // Generate secure token
        const token = crypto.randomBytes(32).toString('hex');

        // Save token & expiry in user
        user.resetToken = token;
        user.resetTokenExpiry = Date.now() + 3600000; // 1 hour
        await user.save();

        // Email content
        const resetLink = `http://localhost:5173/reset-password/${token}`;

        // Setup email transport (using Gmail)
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: "vikat2360@gmail.com",
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: 'vikat2360@gmail.com',
            to: user.email,
            subject: 'Password Reset',
            html: `<p>Click <a href="${resetLink}">here</a> to reset your password. This link will expire in 1 hour.</p>`,
        });

        return res.status(200).json({ success: true, message: 'If user exists, reset link sent.' });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Server error' });
    }
}

export const resetPasswordHandler = async (req, res) => {
    const { token } = req.params;
    const { newPassword } = req.body;

    try {
        const user = await User.findOne({
            resetToken: token,
            resetTokenExpiry: { $gt: Date.now() }, // token should not be expired
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired token' });
        }

        // Hash the new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password and clear token fields
        user.password = hashedPassword;
        user.resetToken = undefined;
        user.resetTokenExpiry = undefined;

        await user.save();

        res.status(200).json({ message: 'Password reset successful. You can now log in.' });
    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({ message: 'Server error' });
    }
}