require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jasonwebtoken");
const JWT_SECRET = "umang123";
const bycrypt = require("bcrypt");
const path = require("path");
const { z } = require("zod");

const User = require("./models/User");
const Todo = require("./models/Todo");
const auth = require("./middleware/auth");

const app = express();

app.use(express.json());

app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URL);

const signupSchema = z.object({
    email:z.email(),
    password: z.string().min(8)

});

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","login.html"));
});

app.post("/signup", async (req,res)=>{
    const result = signupSchema.safeParse(req.body);
    if(!result.success){
        return res.status(403).json({
            msg:"Invalid Inputs"
        });
    }
    const existingUser = await User.findOne({
        email:req.body.email
    });
    if(existingUser){
        return res.json({
            msg:"user already exists"
        });
    }
    const hashedPassword = await bcrypt.hash(req.body.password,10);

    await User.create({
        email:req.body.emial,
        password:hashedPassword
    });

    res.json({
        msg:"signed up done!!"
    });
});

app.post("/login", async (req,res)=>{
    
})