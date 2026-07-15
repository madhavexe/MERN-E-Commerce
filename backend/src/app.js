const express = require('express');
const cors = require('cors')

const app = express()

//middlewares
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors())

//requiring routes
const authRoute = require('./routes/auth.route')
const productRoute = require('./routes/product.route')
const orderRoute = require('./routes/order.route')
const analyticsRoute = require('./routes/analytics.route')

//using routes
app.use('/api/auth', authRoute)
app.use('/api/products', productRoute)
app.use('/api/orders', orderRoute)
app.use('/api/analytics', analyticsRoute)




module.exports = app

