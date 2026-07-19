const express = require('express');
const cors = require('cors')

const app = express()

//middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000"
    ],
    credentials: true
}))

//requiring routes
const authRoute = require('./routes/auth.route')
const productRoute = require('./routes/product.route')
const orderRoute = require('./routes/order.route')
const analyticsRoute = require('./routes/analytics.route')
const paymentRoute = require('./routes/payment.route')

//using routes
app.use('/api/auth', authRoute)
app.use('/api/products', productRoute)
app.use('/api/orders', orderRoute)
app.use('/api/analytics', analyticsRoute)
app.use('/api/payment', paymentRoute);




module.exports = app

