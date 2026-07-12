const mongoose = require('mongoose')

const connectToDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI)
        console.log('DB connected successfully')
    } catch (err) {
        console.log(err)
    }
}

module.exports = connectToDB