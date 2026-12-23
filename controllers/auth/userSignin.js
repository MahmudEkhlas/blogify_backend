import User from "../../models/user.js";


async function handleUserSignin(req, res) {
    const { email, password } = req.body;
    try {
        const token = await User.matchPassword(email, password);
        return res.cookie("token", token).redirect("/");
    } catch (error) {
        res.render('signin',{
            error:"Incorrect email or Password"
        });
    }

    
}

export { handleUserSignin };