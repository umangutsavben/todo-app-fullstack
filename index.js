require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const path = require("path");
const { z } = require("zod");

const User = require("./models/User");
const Todo = require("./models/Todo");
const auth = require("./middleware/auth");

const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

const signupSchema = z.object({
    email: z.email(),
    password: z.string().min(8)
});

app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "login.html")
    );
});

app.post("/signup", async (req, res) => {

    const result = signupSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            msg: "Invalid Inputs"
        });
    }

    const existingUser = await User.findOne({
        email: req.body.email
    });

    if (existingUser) {
        return res.json({
            msg: "User already exists"
        });
    }

    const hashedPassword =
        await bcrypt.hash(req.body.password, 10);

    await User.create({
        email: req.body.email,
        password: hashedPassword
    });

    res.json({
        msg: "Signup successful"
    });
});

app.post("/login", async (req, res) => {

    const user = await User.findOne({
        email: req.body.email
    });

    if (!user) {
        return res.status(401).json({
            msg: "User not found"
        });
    }

    const match = await bcrypt.compare(
        req.body.password,
        user.password
    );

    if (!match) {
        return res.status(401).json({
            msg: "Wrong password"
        });
    }

    const token = jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET
    );

    res.json({
        token
    });
});

app.post("/todo", auth, async (req, res) => {

    await Todo.create({
        title: req.body.title,
        userId: req.userId
    });

    res.json({
        msg: "Todo Added"
    });
});

app.get("/todo", auth, async (req, res) => {

    const todos = await Todo.find({
        userId: req.userId
    });

    res.json(todos);
});

app.delete("/todo/:id", auth, async (req, res) => {

    await Todo.deleteOne({
        _id: req.params.id,
        userId: req.userId
    });

    res.json({
        msg: "Deleted"
    });
});

app.listen(3000, () => {
    console.log("Server Running On Port 3000");
});