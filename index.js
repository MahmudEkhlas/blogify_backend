import express from "express";
import path from "path"
import userRouter from "./routes/user.js";
import connectMongoDb from "./connect.js";
import conf from "./conf/conf.js";

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.get('/', (req,res)=>{
    res.render("home");
})
app.use("/user", userRouter);
connectMongoDb(conf.MONGO_URL).then(() => console.log("MongoDB connected"));

app.listen(conf.PORT, ()=> console.log(`Server Started at PORT: ${conf.PORT}`));


