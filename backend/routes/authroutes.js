const express = require('express')
const bcrypt = require('bcryptjs')
const User = require('../model/userSchema')

const jwt = require('jsonwebtoken')
const router = express.Router()

router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        //check if user is already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists" })
        }

        const salt = await bcrypt.genSalt(10); 
        const hashPassword = await bcrypt.hash(password, salt);


        user = new User({
            name,
            email,
            password: hashPassword
        });
        // console.log(req.body)
        await user.save(); // ✅ Important!

        return res.status(201).json({ message: "User registered successfully" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: 'sarver error' })
    }
})
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        // chack if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(500).json({ message: "Invalid properties" })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(500).json({ message: "Invalid password" })
        }
        const payload = {
            user: {
                id: user.id
            }
        };
        jwt.sign(
            payload, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );


    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: 'sarver error' })
    }
})

module.exports = router;