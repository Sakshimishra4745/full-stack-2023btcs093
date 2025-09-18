import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import { sendWelcomeEmail } from "../sevices/emailservice.js"

export const registerUser = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        if (confirmPassword != password) {
            return res.status(400).json({ message: "Passwords did not match" });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        await sendWelcomeEmail(email, name);

        res.status(201).json({
            message: "User registered successfully and email sent!",
            user
        });
    } catch (error) {
        console.error("Register Error:", error.message);
        res.status(500).json({ error: error.message });
    }
};


