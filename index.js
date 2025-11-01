
import express from "express";
import bodyParser from "body-parser";
import morgan from "morgan";
import {dirname} from "path";
import { fileURLToPath } from "url";

const port = 3002;
const app = express();
const __dirname = dirname(fileURLToPath(import.meta.url));

const password = "iLoveProgramming";


app.use(morgan('combined'));
app.use(bodyParser.urlencoded({extended : true}));

app.get("/",(req,res)=>{
    res.sendFile(__dirname+"/public/index.html");
});

app.post("/check",(req,res)=>{
    console.log(req.body);
    if(password==req.body.password){
        res.sendFile(__dirname+"/public/secret.html");
    }
    else{
        res.send("<h3>Password is wrong.</h3>");
    }
});

app.listen(port,()=>{
    console.log("port is 3002");
});