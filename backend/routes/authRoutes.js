const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { UserModel } = require("../model/UserModel");

// SIGNUP API
router.post("/signup", async (req, res) => {
    try {
        const { name, email, mobile, password } = req.body || {};

        if (!name || !email || !mobile || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            return res.status(400).json({
                message: "Enter a valid 10-digit mobile number"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await UserModel.findOne({
            $or: [
                { email: normalizedEmail },
                { mobile }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email or mobile number already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new UserModel({
            name: name.trim(),
            email: normalizedEmail,
            mobile,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or mobile number already registered"
            });
        }

        console.log(error);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

// LOGIN API
router.post("/login", async (req, res) => {
    try {
        const { mobile, password } = req.body || {};

        if (!mobile || !password) {
            return res.status(400).json({
                message: "Mobile number and password are required"
            });
        }

        const user = await UserModel.findOne({ mobile });

        if (!user) {
            return res.status(401).json({
                message: "Invalid mobile number or password"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid mobile number or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                mobile: user.mobile
            }
        });

    } catch (error) {
        console.log("Login Error:", error);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

module.exports = router;