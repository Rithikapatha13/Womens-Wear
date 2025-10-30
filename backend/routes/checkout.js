const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');


router.post('/', (req, res) => {
  const { customer_name, customer_email } = req.body;
  
  if (!customer_name || !customer_email) {
    return res.status(400).json({ error: 'Customer name and email are required' });
  }
  

  Cart.getAllItems((err, cartData) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (!cartData.items || cartData.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }
    
   
    const orderData = {
      customer_name,
      customer_email,
      cartItems: cartData.items,
      total: cartData.total
    };
    
    Order.create(orderData, (err, order) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      
      Cart.clearCart((clearErr) => {
        if (clearErr) {
          console.error('Error clearing cart:', clearErr.message);
        }
        
       
        res.json({
          receipt: {
            receipt_id: order.receipt_id,
            customer_name: order.customer_name,
            customer_email: order.customer_email,
            order_date: order.order_date,
            total: order.total_amount,
            items: order.items
          },
          message: 'Order placed successfully'
        });
      });
    });
  });
});

module.exports = router;