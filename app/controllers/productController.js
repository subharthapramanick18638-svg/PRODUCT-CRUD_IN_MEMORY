const Product = require("../models/Product");

class productController {
    // CREATE PRODUCT
    async createProduct(req, res) {
        try {
            const { name, description, price, category, inStock } = req.body;
            
            const product = await Product.create({
                name,
                description,
                price,
                category,
                inStock
            });

            res.status(201).json({
                success: true,
                message: "Product Created Successfully",
                data: product
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };


    // GET ALL PRODUCTS
    async getProducts(req, res) {
        try {
            const products = await Product.find();

            res.status(200).json({
                success: true,
                count: products.length,
                data: products
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };


    // GET SINGLE PRODUCT
    async getSingleProduct(req, res) {
        try {
            const product = await Product.findById(req.params.id);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product Not Found"
                });
            }

            res.status(200).json({
                success: true,
                data: product
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };


    // UPDATE PRODUCT
    async updateProduct(req, res) {
        try {
            const product = await Product.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product Not Found"
                });
            }

            res.status(200).json({
                success: true,
                message: "Product Updated Successfully",
                data: product
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };


    // DELETE PRODUCT
    async deleteProduct(req, res) {
        try {
            const product = await Product.findByIdAndDelete(req.params.id);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product Not Found"
                });
            }

            res.status(200).json({
                success: true,
                message: "Product Deleted Successfully"
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };
}


module.exports = new productController();