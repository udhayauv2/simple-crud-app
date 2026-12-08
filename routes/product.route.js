const express = require('express');
const Product = require('../models/product.model');
const router = express.Router();
const {
    getProducts,
    getProduct,
    putProduct,
    deleteProduct,
    updateProduct
} = require('../controllers/product.controller');



router.get('/', getProducts);
router.get('/:id', getProduct);
router.put('/:id', putProduct);
router.delete('/:id', deleteProduct);
router.post('/', updateProduct);

module.exports = router;