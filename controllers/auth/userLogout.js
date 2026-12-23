import conf from "../../conf/conf.js"

function handleUserLogout(req,res){
    return res.clearCookie(conf.COOKIE_NAME).redirect("/");
}

export default handleUserLogout;