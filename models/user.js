import mongoose from "mongoose";
import { createHmac, randomBytes } from 'node:crypto';
import { createToken } from "../services/auth.js";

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
        type: String
    },
    password: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String,
        default: "/images/default.jpg"
    },
    role: {
        type: String,
        enum: ["USER", "ADMIN"],
        default: "USER"
    }
}, { timestamps: true });


userSchema.pre("save", function () {
    const user = this;
    if (!user.isModified("password")) return;

    const salt = randomBytes(16).toString("hex");
    const hash = createHmac('sha256', salt)
        .update(user.password)
        .digest('hex');
    this.salt = salt;
    this.password = hash;
});

userSchema.static('matchPassword', async function (email, password) {
    const user = await this.findOne({ email });
    if (!user) throw new Error("User Not found");
    const salt = user.salt;
    const hashedPassword = user.password;

    const checkPassword = createHmac('sha256', salt)
        .update(password)
        .digest('hex');

    if (hashedPassword !== checkPassword)
        throw new Error("Incorrect Password");

    const token  = createToken(user);
    return token;
});

const User = mongoose.model('user', userSchema);
export default User;