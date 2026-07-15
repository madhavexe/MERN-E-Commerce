const orderModel = require('../models/order.model')
const productModel = require('../models/product.model')
const userModel = require('../models/user.schema')

const getAdminStats = async (req, res) => {
    try {
        const totalOrders = await orderModel.countDocuments({})
        const totalProducts = await productModel.countDocuments({})
        const totalUsers = await userModel.countDocuments({})

        const orders = await orderModel.find({})
        const totalRevenue = orders.reduce((acc, item) => acc + item.totalAmount, 0);

        return res.json({ totalOrders, totalProducts, totalUsers, totalRevenue })

    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Server Error" })
    }
}

module.exports = { getAdminStats }