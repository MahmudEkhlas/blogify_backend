import { validateToken } from "../../services/auth.js";


function checkforAuthentication(cookieName) {
    return (req, res, next) => {
        const tokenCookie = req.cookies[cookieName];
        req.user = null;

        if (!tokenCookie) return next();

        const token = tokenCookie;
        try {
            const user = validateToken(token);
            req.user = user;
        } catch (error) { }

        return next();
    }
}

export default checkforAuthentication;