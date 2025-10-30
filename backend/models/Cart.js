const db = require('../database/database');

class Cart {
  static getAllItems(callback) {
    const sql = `
      SELECT ci.*, p.name, p.price, p.image, (ci.quantity * p.price) as item_total
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      ORDER BY ci.added_at DESC
    `;
    db.all(sql, [], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
      
        const total = rows.reduce((sum, item) => sum + parseFloat(item.item_total), 0);
        callback(null, { items: rows, total: total.toFixed(2) });
      }
    });
  }

  static addItem(productId, quantity, callback) {
    
    const checkSql = `SELECT * FROM cart_items WHERE product_id = ?`;
    db.get(checkSql, [productId], (err, existingItem) => {
      if (err) {
        callback(err);
      } else if (existingItem) {
     
        const updateSql = `UPDATE cart_items SET quantity = quantity + ? WHERE product_id = ?`;
        db.run(updateSql, [quantity, productId], function(err) {
          callback(err);
        });
      } else {
        
        const insertSql = `INSERT INTO cart_items (product_id, quantity) VALUES (?, ?)`;
        db.run(insertSql, [productId, quantity], function(err) {
          callback(err);
        });
      }
    });
  }

  static updateQuantity(itemId, quantity, callback) {
    if (quantity <= 0) {
      
      this.removeItem(itemId, callback);
    } else {
      const sql = `UPDATE cart_items SET quantity = ? WHERE id = ?`;
      db.run(sql, [quantity, itemId], function(err) {
        callback(err);
      });
    }
  }

  static removeItem(itemId, callback) {
    const sql = `DELETE FROM cart_items WHERE id = ?`;
    db.run(sql, [itemId], function(err) {
      callback(err);
    });
  }

  static clearCart(callback) {
    const sql = `DELETE FROM cart_items`;
    db.run(sql, [], function(err) {
      callback(err);
    });
  }
}

module.exports = Cart;