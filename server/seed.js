const Database = require('better-sqlite3');
const db = new Database('shop.db');

// 3 tables create pannrom
db.exec(`
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS products;
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, area TEXT);
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER,
  product_id INTEGER, quantity INTEGER, order_date TEXT);
`);

// customers add pannrom
const addCustomer = db.prepare('INSERT INTO customers (name, area) VALUES (?, ?)');
[['Priya','Anna Nagar'], ['Karthik','KK Nagar'], ['Divya','Simmakkal'],
 ['Arun','Tallakulam'], ['Meena','Goripalayam']].forEach(c => addCustomer.run(...c));

// products add pannrom
const addProduct = db.prepare('INSERT INTO products (name, price) VALUES (?, ?)');
[['Sungudi Saree',850], ['Jasmine (1 kg)',600],
 ['Jigarthanda',60], ['Banana Chips',120]].forEach(p => addProduct.run(...p));

// 300 sample orders add pannrom
const addOrder = db.prepare(
  'INSERT INTO orders (customer_id, product_id, quantity, order_date) VALUES (?, ?, ?, ?)');
const random = n => Math.floor(Math.random() * n) + 1;
const two = n => String(n).padStart(2, '0');

for (let i = 0; i < 300; i++) {
  addOrder.run(random(5), random(4), random(5), `2026-${two(random(12))}-${two(random(28))}`);
}
console.log('Database ready');