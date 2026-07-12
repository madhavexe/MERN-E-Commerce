const express = require('express')
const authController = require('../controllers/auth.controller')
const { protect } = require('../middlewares/authMiddleware')
const { admin } = require('../middlewares/adminMiddleware')

const authRouter = express.Router()

router.post('/register', authController.registerUserController)
router.post('/login', authController.loginUserController)
router.get('/users',protect, admin, authController.getUsersController)

module.exports = authRouter