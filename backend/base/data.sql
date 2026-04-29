-- Seed data for stock management (categories + products)
-- Works on MySQL/MariaDB and stays FK-safe by deleting in order.

DELETE FROM products;
DELETE FROM categories;

-- Categories
INSERT INTO categories (id, name, description, created_at, updated_at) VALUES
  (1, 'Electronics', 'Phones, laptops and accessories', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (2, 'Office', 'Stationery and office supplies', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (3, 'Home', 'Home and kitchen essentials', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (4, 'Sports', 'Sports and fitness equipment', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (5, 'Food', 'Non-perishable food items', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Products
INSERT INTO products (id, name, description, price, category_id, created_at, updated_at) VALUES
  (1, 'USB-C Cable (1m)', 'Fast charging USB-C cable', 6.90, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (2, 'Wireless Mouse', 'Ergonomic wireless mouse', 19.99, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (3, 'Laptop Stand', 'Adjustable aluminum stand', 29.50, 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (4, 'Water Bottle 1L', 'BPA-free bottle', 9.90, 4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (5, 'Yoga Mat', 'Non-slip mat', 24.00, 4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (6, 'LED Desk Lamp', 'Dimmable lamp with USB port', 18.75, 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (7, 'Cooking Pan 28cm', 'Non-stick pan', 22.30, 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (8, 'Canned Beans', '400g can', 1.40, 5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (9, 'Rice 1kg', 'Long grain rice', 2.80, 5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (10, 'Headphones', 'Over-ear wired headphones', 34.90, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
