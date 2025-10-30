const db = require('../database/database');

class Product {
  static getAll(callback) {
    const sql = `SELECT * FROM products ORDER BY name`;
    db.all(sql, [], callback);
  }

  static getById(id, callback) {
    const sql = `SELECT * FROM products WHERE id = ?`;
    db.get(sql, [id], callback);
  }
}

module.exports = Product;