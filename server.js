import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken"
import database from "./model/db.js";
import bookRoutes from "./routes/routes.js"
import mongoose from "mongoose";
import "dotenv/config";
import bcrypt from "bcrypt"

const PORT =  process.env.PORT|| 8001;
const app = express();
app.use(cors());
app.use(express.json());


app.post("/register", async (req, res) => {
    try {
        const { id, name, email, phoneno, password } = req.body;
        if (typeof email !== "string" || typeof name !== "string" || !email.trim() || !name.trim()) {
            return res.status(400).json({
                message: "Invalid email or name"
            })
        }
        if (!phoneno || typeof phoneno !== "string") {
            return res.status(400).json({
                message: "Invalid email or name"
            })
        }

        if (!password || password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }


        const cleanEmail = email.trim().toLowerCase();
        const cleanName = name.trim();

        const existingRegi = await database.findOne({ email: cleanEmail });

        if (existingRegi) {
            return res.status(409).json({
                message: "Already registered",
            });
        }

        const hashpassword=await bcrypt.hash(password,10);

        const details = { id, name: cleanName, email: cleanEmail, phoneno, password:hashpassword};
        const Database = new database(details);
        await Database.save();

        res.status(201).json({
            message: "Registration successful"
        });

    } catch (error) {
        return res.status(500).json({ message: error });
    }
})

app.post("/login", async (req, res) => {
    try {
        const {  email, password } = req.body;
        if (typeof email !== "string"  || !email.trim() || !password) {
            return res.status(400).json({
                message: "Invalid email or password"
            })
            }
        const cleanEmail = email.trim().toLowerCase();

        const user = await database.findOne({email: cleanEmail });
        const isMatch=await bcrypt.compare(password,user.password);


        if (!isMatch) {
            return res.status(401).json({

                message: "Invalid email or password ",
            });
        }
        const data = {  email: cleanEmail};

        const token = jwt.sign(data, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1d' });

        res.status(200).json({
            Token: token,
        });

    } catch (error) {
        return res.status(500).json({ message: error });
    }
});


app.use("/api", bookRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(
                `Server running on port ${PORT}`
            );
        });
    })
    .catch((error) => {
        console.log("Database Connection Failed:", error);
    });
