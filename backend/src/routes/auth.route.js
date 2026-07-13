const express = require('express')
const authController = require('../controllers/auth.controller')
const { protect } = require('../middlewares/authMiddleware')
const { admin } = require('../middlewares/adminMiddleware')

const authRouter = express.Router()


authRouter.post('/register', authController.registerUserController)
authRouter.post('/login', authController.loginUserController)
authRouter.get('/users',protect, admin, authController.getUsersController)

module.exports = authRouter