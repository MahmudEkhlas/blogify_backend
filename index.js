import express from "express";
import path from "path"
import userRouter from "./routes/user.js";
import connectMongoDb from "./connect.js";
import conf from "./conf/conf.js";
import cookieParser from "cookie-parser";
import checkforAuthentication from "./middlewares/auth/authentication.js";


const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(checkforAuthentication(conf.COOKIE_NAME));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.get('/', (req,res)=>{
    res.render("home", { 
        user:req.user
    });
});
app.use("/user", userRouter);
connectMongoDb(conf.MONGO_URL).then(() => console.log("MongoDB connected"));

app.listen(conf.PORT, ()=> console.log(`Server Started at PORT: ${conf.PORT}`));


