const express = require('express');
const router = express.Router();
const Product = require('../models/Product');


router.get('/', (req, res) => {
  Product.getAll((err, products) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ products });
  });
});


router.get('/:id', (req, res) => {
  const id = req.params.id;
  
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid product ID' });
  }
  
  Product.getById(id, (err, product) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ product });
  });
});

module.exports = router;