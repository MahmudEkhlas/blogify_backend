import User from "../../models/user.js";


async function handleUserSignup(req,res) {
    const {fullName, email, password} = req.body;
    await User.create({
        fullName,
        email,
        password
    });
    return res.redirect("/");
}

export {handleUserSignup};