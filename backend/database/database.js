const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'ecommerce.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
    initializeDatabase();
  }
});

function initializeDatabase() {
  // !Products table!
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    description TEXT,
    image TEXT,
    category TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
    if (err) {
      console.error('Error creating products table:', err.message);
    } else {
      console.log('Products table ready');
      insertSampleProducts();
    }
  });

  // !Cart items table!
  db.run(`CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    added_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products (id)
  )`, (err) => {
    if (err) {
      console.error('Error creating cart_items table:', err.message);
    } else {
      console.log('Cart items table ready');
    }
  });

  // !Orders table for checkout!
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    receipt_id TEXT UNIQUE
  )`, (err) => {
    if (err) {
      console.error('Error creating orders table:', err.message);
    } else {
      console.log('Orders table ready');
    }
  });

  // !Order items table!
  db.run(`CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders (id),
    FOREIGN KEY (product_id) REFERENCES products (id)
  )`, (err) => {
    if (err) {
      console.error('Error creating order_items table:', err.message);
    } else {
      console.log('Order items table ready');
    }
  });
}

function insertSampleProducts() {
  const products = [
  {
    name: 'Zara Floral Midi Dress',
    price: 990.00,
    description: 'Elegant floral print midi dress with a flowy silhouette, perfect for brunches and outings.',
    category: 'Dresses',
    image: 'https://images-cdn.ubuy.co.in/64809faef5ece232c9077d16-womens-boho-midi-floral-dress-summer.jpg'
  },
  {
  name: "Mohey Women's Embroidered Art Silk Saree",
  price: 2999.00,
  description: "Elegant art-silk saree with rich embroidery for festive occasions",
  category: "Sarees",
  image: "https://images.openai.com/thumbnails/url/77uu4XicDcndEoFAGADQJ6IlZJsxRiY_ZahQucxau9vPttVnWE_ldbwN5_Z8PxxAdbZhUElarYDeenCVqM86yECQPqkro-O1UkKyeTP7n73Y3_CahBeNLEpRXsSwnZLhFE7O6LwqxrEPqNI-T4mJxYHHTfDGbFm3B47fQZOa-_uCuYPWG2VdcUqcce4xOrnEjJdu3kMv04lKq8Z6gCdgme5O8mRTZm34iI4CZc_wB3YIPgI"
  },

   {
    name: "DressBerry Floral Embroidered Fit & Flare Midi Dress",
    price: 813.00,
    description: "Floral embroidered midi western dress, fit & flare silhouette for casual to semi-formal",
    category: "Dresses",
    image: "https://www.jiomart.com/images/product/original/460996269_darkblue/women-floral-embroidered-fit-flare-maxi-dress-model6-460996269_darkblue-6-202310112326.jpg?im=Resize=(500,630)"
  },
  {
    name: 'ONLY A-Line Summer Dress',
    price: 2899.00,
    description: 'Lightweight cotton A-line dress with pastel prints and short sleeves.',
    category: 'Dresses',
    image: 'https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2025/FEBRUARY/25/F4VTr1H4_b2326c0f616048be96a79705f107892b.jpg'
  },
  {
    name: 'Global Desi Printed Maxi Dress',
    price: 4290.00,
    description: 'Vibrant ethnic maxi dress with boho prints and flowy hemline for festive occasions.',
    category: 'Dresses',
    image: 'https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/26088664/2023/11/28/58a111c9-23da-4144-a49a-52be6f762f321701152000564EthnicDresses1.jpg'
  },
  {
    name: 'Sabyasachi Banarasi Silk Saree',
    price: 1899.00,
    description: 'Luxurious handcrafted Banarasi silk saree with intricate golden zari embroidery.',
    category: 'Sarees',
    image: 'https://cdn0.weddingwire.in/article/1407/original/1280/jpg/17041-wedding-saree-collection-with-price-sabyasachi-mukherjee-banarasi-saree.jpeg'
  },
  {
    name: 'Biba Cotton Printed Saree',
    price: 4599.00,
    description: 'Lightweight and breathable printed cotton saree for casual and office wear.',
    category: 'Sarees',
    image: 'https://www.biba.in/on/demandware.static/-/Sites-biba-product-catalog/default/dw28afbd17/images/aw22/ckd8455aw22owht_1.jpg'
  },
  {
    name: 'FabIndia Tussar Silk Saree',
    price: 1299.00,
    description: 'Pure tussar silk saree with handwoven patterns and elegant earthy tones.',
    category: 'Sarees',
    image: 'https://img.tatacliq.com/images/i7/437Wx649H/MP000000009889666_437Wx649H_202107011903361.jpeg'
  },
  {
    name: 'Kalanjali Kanjivaram Silk Saree',
    price: 2499.00,
    description: 'Traditional Kanjivaram silk saree featuring rich zari borders and royal motifs.',
    category: 'Sarees',
    image: 'https://www.mohifashion.com/cdn/shop/collections/TI_2459_1_cddd9430-65d6-422c-b3a6-75fc5d6f15f3.jpg?v=1729144580&width=1500'
  },
  {
    name: 'W for Women Georgette Saree',
    price: 3999.00,
    description: 'Stylish georgette saree with modern digital prints and lightweight drape.',
    category: 'Sarees',
    image: 'https://assets2.andaazfashion.com/media/catalog/product/w/h/white-georgette-stone-embroidered-light-weight-saree-sarv168826-1.jpg'
  }
];

  

  db.run(`DELETE FROM products`, () => {
    const stmt = db.prepare(`INSERT INTO products (name, price, description, category, image) VALUES (?, ?, ?, ?, ?)`);
    
    products.forEach(product => {
      stmt.run([product.name, product.price, product.description, product.category, product.image], (err) => {
        if (err) {
          console.error('Error inserting product:', err.message);
        }
      });
    });
    
    stmt.finalize();
    console.log('Sample products inserted');
  });
}

module.exports = db;