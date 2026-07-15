const express = require('express')
const orderController = require('../controllers/order.controller')
const {protect} = require('../middlewares/authMiddleware')
const {admin} = require('../middlewares/adminMiddleware')

const orderRouter = express.Router()



// ADMIN ROUTES
orderRouter.get('/',protect, admin, orderController.getOrders)

orderRouter.put('/:id/status', protect, admin, orderController.updateOrderStatus)




// USER ROUTES
orderRouter.post('/', protect, orderController.createOrder)

orderRouter.get('/my-orders',protect, orderController.userOrders)




module.exports = orderRouter

