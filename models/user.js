import mongoose from "mongoose";
import { createHmac, randomBytes } from 'node:crypto';

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    salt: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String,
        default: "/images/default.png"
    },
    role: {
        type: String,
        enum: ["USER", "ADMIN"],
        default: "USER"
    }
}, { timestamps: true });


userSchema.pre("save", function (next) {
    const user = this;
    if (!user.isModified("password")) return;

    const salt = randomBytes(16).toString();
    const hash = createHmac('sha256', salt)
               .update(user.password)
               .digest('hex');
    this.salt = salt;
    this.password = hash;
    next();
});
const User = new mongoose.model('user', userSchema);
export default User;