import { Router } from "express";
import { handleUserSignup } from "../controllers/auth/userSignup.js";
import { handleUserSignin } from "../controllers/auth/userSignin.js";

const userRouter = Router();

//get request
//for rendering the signup page
userRouter.get("/signup", (req, res) => {
    return res.render("signup");
});
//for rendering the sign in page
userRouter.get("/signin", (req, res) => {
    return res.render("signin");
});

//post requests
userRouter.post("/signin", handleUserSignin);
userRouter.post("/signup", handleUserSignup );


export default userRouter;