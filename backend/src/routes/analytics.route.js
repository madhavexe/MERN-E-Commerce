const express = require('express')
const { protect } = require('../middlewares/authMiddleware')
const { admin } = require('../middlewares/adminMiddleware')
const { getAdminStats } = require('../controllers/analytics.controller')

const analyticsRouter = express.Router()

analyticsRouter.get('/', protect, admin, getAdminStats)

module.exports = analyticsRouter