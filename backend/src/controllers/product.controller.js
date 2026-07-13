const productModel = require('../models/product.model')
const cloudinary = require('../config/cloudinary')

const getProducts = async (req, res) => {
    try {
        const products = await productModel.find({});
        res.json(products);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Server Error' });
    }
}

const getProductById = async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id)

        if (product) {
            res.json(product)
        } else {
            return res.status(404).json({ message: 'Product not found' })
        }
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Server Error' })
    }
}

const createProduct = async (req, res) => {
    const { name, description, price, category, stock } = req.body

    let imageUrl = ''

    try {
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path)
            console.log(result)
            imageUrl = result.secure_url

            const product = await productModel.create({
                name,
                description,
                price,
                category,
                stock,
                imageUrl
            })

            return res.status(201).json({ message: 'Product created successfully', product })
        } else {
            return res.status(400).json({ message: 'Product creation unsuccessful' })
        }
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Server Error' })

    }
}

const updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        const product = await productModel.findById(req.params.id);

        if (product) {
            product.name = name ?? product.name
            product.description = description ?? product.description
            product.price = price ?? product.price
            product.category = category ?? product.category
            product.stock = stock ?? product.stock

            if (req.file) {
                const result = await cloudinary.uploader.upload(req.file.path)
                console.log(result)
                product.imageUrl = result.secure_url
            }

            const updatedProduct = await product.save()
            res.json({
                message: 'Product updated successfully',
                updatedProduct
            })

        } else {
            return res.status(404).json({ message: 'Product not found' })
        }
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Server Error' })
    }
}

const deleteProduct = async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id)

        if (product) {
           await product.deleteOne();
           res.json({message: 'Product deleted successfully'})

        } else {
            return res.status(404).json({ message: 'Product not found' })
        }
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: 'Server Error' })
    }
}

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct }