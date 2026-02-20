import mongoose from "mongoose";
import bcrypt from 'bcryptjs';
import { ROLES } from "../constants/roles.js";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        index: true,
    },
    password: {
        type: String,
        required: true,
        minLength: 6,
        select: false,
    },
    role: {
        type: String,
        enum: Object.values(ROLES),
        default: ROLES.USER,
    },
}, {timestamps: true});



// Pre-save Hook (Password Hashing)
userSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 12);
    next();
})


// Instance Method (Password Check)
userSchema.methods.comparePassword = function (password) {
    return bcrypt.compare(password, this.password);
}


export const User = mongoose.model("User", userSchema);