const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const userModel = require('../models/user.schema')
const sendEmail = require('../utils/sendEmail')

//generate token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })
}

//register user 
const registerUserController = async (req, res) => {

    const { name, email, password } = req.body

    try {
        const existingUser = await userModel.findOne({ email })

        if (existingUser) {
            return res.status(400).json({ message: 'User already exists with this email' })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            name, email, password: hashedPassword
        })

        if (user) {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();

            const subject = 'Welcome to Shopnest - Your OTP for Registration'

            const message = `Welcome to ShopNest,
            To complete your registration, please use this One-Time Password (OTP):
            Your OTP for ShopNest registration is: ${otp}`

            await sendEmail(email, subject, message)

            res.status(201).json({
                message: 'User registered successfully',
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            })
        } else {
            res.status(400).json({ message: 'Invalid User data' })
        }

    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Server error' })
    }

}

//login user
const loginUserController = async (req, res) => {
    const { email, password } = req.body

    try {
        const user = await userModel.findOne({ email })

        if (user && await bcrypt.compare(password, user.password)) {

            res.json({
                message: 'User logged in successfully',
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            })
        } else {
            res.status(400).json({ message: 'Invalid email or password' })
        }
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Server error' })
    }
}

// get all users
const getUsersController = async (req, res) => {
    try {
        const users = await userModel.find({}).select('-password')
        res.json({ users })
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Server error' })
    }
}


module.exports = { registerUserController, loginUserController, getUsersController }
