const express = require("express");

const router = express.Router();

const productcontroller = require("../controllers/productController");


router.post("/products",productcontroller.createProduct);

router.get("/products",productcontroller.getProducts);

router.get("/products/:id",productcontroller.getSingleProduct);

router.put("/products/:id",productcontroller.updateProduct);

router.delete("/products/:id",productcontroller.deleteProduct);


module.exports = router;