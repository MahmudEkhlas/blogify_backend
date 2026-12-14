import express from "express"
import path from "path"

const app = express();

const port = 8840;

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.get('/', (req,res)=>{
    res.render("home");
})

app.listen(port, ()=> console.log(`Server Started at PORT: ${port}`));


