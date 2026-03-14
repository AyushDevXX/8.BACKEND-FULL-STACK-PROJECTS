import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    resetToken: {
        type: String,
        default: null,
    },

    resetTokenExpiry: {
        type: Date,
        default: null,
    },
}, { timestamps: true });

const userModel = mongoose.model("users", userSchema);

export default userModel;
