import User from "../../models/user.js";


async function handleUserSignin(req, res) {
    const { email, password } = req.body;
    const user = await User.matchPassword(email, password);
    console.log("User", user);

    return res.redirect("/");
}

export { handleUserSignin };