import express from 'express';
import "dotenv/config"

const app = express();
app.set("view engine","ejs");

app.get("/",(req,res)=>{
    res.render("index",{javascript:121});
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is listening at localhost:${process.env.PORT}`)
})