require('dotenv').config()
const app = require('./src/app')
const connectToDB = require('./src/config/db')

const dns = require('dns')

// Change DNS
dns.setServers(["1.1.1.1", "8.8.8.8"]);

connectToDB()

app.listen(5000, () => {
    console.log('server running on PORT 5000')
})
