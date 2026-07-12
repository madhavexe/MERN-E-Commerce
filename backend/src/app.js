const express = require('express');
const cors = require('cors')

const app = express()

//middlewares
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors())

//requiring routes
const authRoute = require('./routes/auth.route')

//using routes
app.use('/api/auth', authRoute)

module.exports = app

