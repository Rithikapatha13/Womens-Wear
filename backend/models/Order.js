const db = require('../database/database');

class Order {
  static create(orderData, callback) {
    const { customer_name, customer_email, cartItems, total } = orderData;
    const receiptId = 'REC-' + Date.now();
    
    db.serialize(() => {
     
      const orderSql = `INSERT INTO orders (customer_name, customer_email, total_amount, receipt_id) VALUES (?, ?, ?, ?)`;
      db.run(orderSql, [customer_name, customer_email, total, receiptId], function(err) {
        if (err) {
          callback(err, null);
          return;
        }
        
        const orderId = this.lastID;
        
       
        const orderItemsSql = `INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)`;
        const stmt = db.prepare(orderItemsSql);
        
        let completed = 0;
        cartItems.forEach(item => {
          stmt.run([orderId, item.product_id, item.quantity, item.price], (err) => {
            if (err) {
              callback(err, null);
              return;
            }
            completed++;
            
            if (completed === cartItems.length) {
              stmt.finalize();
              
              
              const getOrderSql = `
                SELECT o.*, oi.product_id, oi.quantity, oi.price, p.name as product_name
                FROM orders o
                JOIN order_items oi ON o.id = oi.order_id
                JOIN products p ON oi.product_id = p.id
                WHERE o.id = ?
              `;
              
              db.all(getOrderSql, [orderId], (err, items) => {
                if (err) {
                  callback(err, null);
                } else {
                  const order = {
                    id: orderId,
                    customer_name,
                    customer_email,
                    total_amount: total,
                    receipt_id: receiptId,
                    order_date: new Date().toISOString(),
                    items: items
                  };
                  callback(null, order);
                }
              });
            }
          });
        });
      });
    });
  }
}

module.exports = Order;