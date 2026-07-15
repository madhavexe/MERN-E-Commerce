const orderModel = require('../models/order.model')
const sendEmail = require('../utils/sendEmail')

// creates an order
const createOrder = async (req, res) => {

    try {
        const { items, totalAmount, address, paymentId } = req.body

        if (!items ||
            items.length === 0 ||
            totalAmount == null ||
            !address ||
            !address.fullName ||
            !address.street ||
            !address.city ||
            !address.postalCode ||
            !address.country) {
            return res.status(400).json({ message: 'Invalid order data' })
        }

        const order = await orderModel.create({
            user: req.user._id,
            items,
            totalAmount,
            address,
            paymentId
        })

        const message = `Dear ${req.user.name},

Thank you for your order! Your order has been successfully created with the following details:

Order ID: ${order._id}
Total Amount: ₹${totalAmount}

Shipping Address:
${address.fullName}
${address.street}
${address.city}
${address.postalCode}
${address.country}

We will notify you once your order is shipped.

Best regards,
ShopNest Team`;

        try {
            await sendEmail(req.user.email, 'Order Created', message)
        } catch (err) {
            console.error('Email sending failed', err)
        }

        return res.status(201).json({ message: 'Order created successfully', order })

    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Server Error' })

    }
}

// user can see his orders
const userOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({ user: req.user._id }).populate('items.productId', 'name price')
        res.json(orders)
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: 'Error fetching orders'
        });
    }
}

// admin can see all the orders
const getOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({}).populate('user', 'id name')
        res.json(orders)
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: 'Error fetching orders'
        });
    }
}

//admin updates order status
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body

        const order = await orderModel.findById(req.params.id)

        if (order) {
            order.status = status ?? order.status

            const updatedOrder = await order.save()

            return res.json(updatedOrder)
        } else {
            return res.status(404).json({ message: 'Order not found' })
        }
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Server Error' })
    }
}

module.exports = { createOrder, userOrders, getOrders, updateOrderStatus }

