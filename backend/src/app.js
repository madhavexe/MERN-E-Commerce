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

//using routes
app.use('/api/auth', authRoute)
app.use('/api/products', productRoute)




module.exports = app

