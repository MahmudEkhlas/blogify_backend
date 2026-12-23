import jwt from "jsonwebtoken"
import conf from "../conf/conf.js";
const secret = conf.JWT_KEY;

function createToken(user) {
    const payload = {
        _id: user._id,
        email: user.email,
        imageUrl: user.imageUrl,
        role: user.role
    }
    const token = jwt.sign(payload, secret);
    return token;
}

function validateToken(token) {
    if (!token) return null;
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }

}

export {
    createToken,
    validateToken
};