const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');


router.get('/', (req, res) => {
  Cart.getAllItems((err, cartData) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(cartData);
  });
});


router.post('/', (req, res) => {
  const { productId, quantity } = req.body;
  
  if (!productId || !quantity) {
    return res.status(400).json({ error: 'Product ID and quantity are required' });
  }
  
  if (quantity <= 0) {
    return res.status(400).json({ error: 'Quantity must be greater than 0' });
  }
  
  Cart.addItem(productId, quantity, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Item added to cart successfully' });
  });
});


router.delete('/:id', (req, res) => {
  const itemId = req.params.id;
  
  if (isNaN(itemId)) {
    return res.status(400).json({ error: 'Invalid cart item ID' });
  }
  
  Cart.removeItem(itemId, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Item removed from cart successfully' });
  });
});


router.put('/:id', (req, res) => {
  const itemId = req.params.id;
  const { quantity } = req.body;
  
  if (isNaN(itemId)) {
    return res.status(400).json({ error: 'Invalid cart item ID' });
  }
  
  if (!quantity && quantity !== 0) {
    return res.status(400).json({ error: 'Quantity is required' });
  }
  
  Cart.updateQuantity(itemId, quantity, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Cart updated successfully' });
  });
});

module.exports = router;