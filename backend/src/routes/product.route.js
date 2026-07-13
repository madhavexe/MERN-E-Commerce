const express = require('express')
const {protect} = require('../middlewares/authMiddleware')
const {admin} = require('../middlewares/adminMiddleware')
const productController = require('../controllers/product.controller')
const multer = require('multer')
const upload = multer({ dest: 'uploads/' })

const productRouter = express.Router()

// USER ROUTES

// user can view all the products
productRouter.get('/', productController.getProducts)

// get a specific product
productRouter.get('/:id', productController.getProductById)


// ADMIN ROUTES

// admin can post new product
productRouter.post('/', protect, admin, upload.single('image'), productController.createProduct)

// admin can update a product
productRouter.put('/:id', protect, admin, upload.single('image'), productController.updateProduct)

// admin can delete a product4
productRouter.delete('/:id', protect, admin, productController.deleteProduct)

module.exports = productRouter