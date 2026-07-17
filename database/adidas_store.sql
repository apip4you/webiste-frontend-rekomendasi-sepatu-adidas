-- ============================================================
--  DATABASE: adidas_store
--  Dibuat untuk: Adidas Official Store Website
--  Cara pakai: copy semua, paste di CMD atau phpMyAdmin
-- ============================================================

-- 1. Buat dan pilih database
CREATE DATABASE IF NOT EXISTS adidas_store
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE adidas_store;

-- ============================================================
-- TABEL 1: categories (kategori produk)
-- ============================================================
CREATE TABLE IF NOT EXISTS categories (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  name      VARCHAR(50)  NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO categories (name) VALUES
  ('Originals'),
  ('Running'),
  ('Football');

-- ============================================================
-- TABEL 2: products (data semua sepatu)
-- ============================================================
CREATE TABLE IF NOT EXISTS products (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(100)   NOT NULL,
  subtitle     VARCHAR(100)   NOT NULL,
  price_usd    DECIMAL(10,2)  NOT NULL,
  price_idr    DECIMAL(15,0)  NOT NULL,
  color        VARCHAR(100),
  color_hex    VARCHAR(10),
  category_id  INT,
  tag          VARCHAR(30),
  highlight    TEXT,
  description  TEXT,
  material     TEXT,
  technology   TEXT,
  image_file   VARCHAR(150),
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

INSERT INTO products
  (name, subtitle, price_usd, price_idr, color, color_hex, category_id, tag, highlight, description, material, technology, image_file)
VALUES
(
  'Adidas Spezial Ice Blue',
  'Men''s Originals Shoes',
  100.00, 1580000,
  'Ice Blue / Cloud White', '#a8c4e0', 1, 'Best Seller',
  'Heritage silhouette reborn in a cool ice blue suede — a street-ready icon.',
  'The Adidas Spezial Ice Blue is a modern take on a classic silhouette. Featuring a premium suede upper in a cool ice blue colorway, this shoe blends heritage style with everyday comfort.',
  'Premium suede upper, textile lining, rubber outsole',
  'Gum rubber outsole for superior grip and classic aesthetic',
  'spezial_ice_blue-removebg-preview.png'
),
(
  'Adidas Adizero',
  'Men''s Running Shoes',
  250.00, 3950000,
  'Solar Green / Core Black', '#84cc16', 2, 'Pro',
  'Race-day weapon. 5 carbon EnergyRods + LIGHTSTRIKE PRO for record-breaking speed.',
  'Built for record-breaking performance. The Adizero features 5 carbon-infused energy rods and a LIGHTSTRIKE PRO midsole for maximum energy return at race pace.',
  'Engineered mesh upper, LIGHTSTRIKE PRO midsole, Continental rubber outsole',
  'LIGHTSTRIKE PRO midsole · 5 carbon-infused EnergyRods · Continental rubber',
  'adidas_adizero-removebg-preview.png'
),
(
  'Adidas Predator League FG',
  'Men''s Football Boots',
  120.00, 1896000,
  'Core Black / White', '#1a1a1a', 3, 'New',
  'Precision control on firm ground — rubber zones for unmatched ball grip.',
  'Engineered for precision on firm ground. The Predator League FG features a Controlframe outsole and Hybridtouch upper with rubber elements for enhanced ball control.',
  'Hybridtouch synthetic upper, Controlframe outsole, rubber elements',
  'Controlframe outsole · Hybridtouch upper · Rubber zone elements for grip',
  'adidas_predator_league_fg-removebg-preview.png'
),
(
  'Predator 26 Whiteout',
  'Men''s Football Boots',
  180.00, 2844000,
  'Cloud White / Silver', '#e5e7eb', 3, NULL,
  'All-white statement boot — clean look, elite performance on firm ground.',
  'The Predator 26 Whiteout makes a bold statement on the pitch. The all-white colorway with silver accents delivers a clean, premium look.',
  'Premium synthetic upper, Controlframe outsole, TPU studs',
  'Controlframe outsole · Hybridtouch upper · Precision stud configuration',
  'adidas-predator-26-whiteout__3_-removebg-preview.png'
),
(
  'Adidas Superstar',
  'Unisex Originals Shoes',
  90.00, 1422000,
  'Cloud White / Core Black', '#ffffff', 1, 'Classic',
  'Since 1969 — the shell toe that defined streetwear culture worldwide.',
  'The Adidas Superstar is a timeless icon. Originally launched in 1969 as a basketball shoe, it has since become one of the most recognizable sneakers in the world.',
  'Full-grain leather upper, rubber shell toe, rubber outsole',
  'Iconic shell toe construction · Full-grain leather · OrthoLite sockliner',
  'adidas_superstar-removebg-preview.png'
),
(
  'Adidas MU',
  'Men''s Football Boots',
  110.00, 1738000,
  'Manchester Red / Core Black', '#dc2626', 3, 'Club',
  'Official Manchester United edition — wear the badge, play with pride.',
  'Official Manchester United edition football boots. Featuring the iconic red and black colorway with the club crest.',
  'Lightweight synthetic upper, firm ground outsole, club badge embroidery',
  'Firm ground outsole · Lightweight synthetic upper · Club edition detailing',
  'adidas_mu-removebg-preview.png'
),
(
  'Adidas Bali',
  'Unisex Originals Shoes',
  95.00, 1501000,
  'Blue Burst / Cloud White', '#38bdf8', 1, NULL,
  'Coastal energy meets classic Originals DNA — vibrant blue for every occasion.',
  'The Adidas Bali brings a fresh coastal vibe to the Originals lineup. The vibrant blue colorway and clean silhouette make it perfect for warm-weather styling.',
  'Leather upper, suede overlays, gum rubber outsole',
  'Gum rubber outsole · Leather and suede construction · OrthoLite sockliner',
  'adidas_bali-removebg-preview.png'
),
(
  'Adidas Lodon',
  'Unisex Originals Shoes',
  95.00, 1501000,
  'Putty Mauve / Sand Strata', '#c4a882', 1, 'Trending',
  'Neutral tones, premium suede — effortlessly versatile for any wardrobe.',
  'The Adidas Lodon is a sophisticated take on the classic Originals silhouette. The neutral colorway and premium suede upper make it a versatile choice for any outfit.',
  'Premium suede upper, textile lining, gum rubber outsole',
  'Gum rubber outsole · Premium suede construction · OrthoLite sockliner',
  'adidas_lodon-removebg-preview.png'
),
(
  'Supernova Rise 3',
  'Men''s Running Shoes',
  130.00, 2054000,
  'Aqua / Cloud White', '#22d3ee', 2, 'New',
  'DREAMSTRIKE+ cushioning for a smooth, energized ride every single day.',
  'The Supernova Rise 3 delivers a smooth, cushioned ride for everyday training. The DREAMSTRIKE+ midsole provides responsive cushioning.',
  'Engineered mesh upper, DREAMSTRIKE+ midsole, rubber outsole',
  'DREAMSTRIKE+ midsole · Engineered mesh upper · Traction rubber outsole',
  'Adidas Supernova Rise 3.png'
),
(
  'Adistar Jellyfish',
  'Women''s Running Shoes',
  160.00, 2528000,
  'Shock Pink / Core Black', '#ec4899', 2, 'New',
  'REPETITOR+ midsole for consistent long-distance cushioning — go further.',
  'The Adistar Jellyfish is designed for long-distance comfort. The unique REPETITOR+ midsole technology provides consistent cushioning over long distances.',
  'Breathable mesh upper, REPETITOR+ midsole, Continental rubber outsole',
  'REPETITOR+ midsole · Continental rubber outsole · Breathable mesh upper',
  'Adidas Adistar Jellyfish.png'
),
(
  'F50 Adiframe',
  'Men''s Football Boots',
  200.00, 3160000,
  'Solar Green / Core Black', '#22c55e', 3, 'Pro',
  'Ultra-lightweight speed boot — SPRINTFRAME outsole for explosive acceleration.',
  'The F50 Adiframe is built for speed. The ultra-lightweight upper and aerodynamic design help you move faster on the pitch.',
  'Ultra-lightweight synthetic upper, SPRINTFRAME outsole, TPU studs',
  'SPRINTFRAME outsole · Ultra-lightweight upper · Speed stud configuration',
  'adidas f50 adiframe (lifestyle).png'
),
(
  'Predator League FG',
  'Men''s Football Boots',
  130.00, 2054000,
  'Core Black / Cloud White', '#374151', 3, NULL,
  'Elite ball control on firm ground — Hybridtouch upper with rubber grip zones.',
  'The Predator League FG delivers elite-level control on firm ground. The Hybridtouch upper with rubber elements gives you superior grip on the ball.',
  'Hybridtouch synthetic upper, Controlframe outsole, rubber elements',
  'Controlframe outsole · Hybridtouch upper · Rubber zone elements',
  'adidas predator league fg.jpg'
);

-- ============================================================
-- TABEL 3: product_specs (spesifikasi teknis tiap produk)
-- ============================================================
CREATE TABLE IF NOT EXISTS product_specs (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  spec_key   VARCHAR(50) NOT NULL,
  spec_value VARCHAR(100) NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO product_specs (product_id, spec_key, spec_value) VALUES
-- Spezial Ice Blue (id:1)
(1,'Upper','Premium suede'), (1,'Lining','Textile'),
(1,'Outsole','Gum rubber'), (1,'Closure','Lace-up'),
(1,'Weight','320g (size 9)'), (1,'Origin','Vietnam'),
-- Adizero (id:2)
(2,'Upper','Engineered mesh'), (2,'Midsole','LIGHTSTRIKE PRO'),
(2,'Outsole','Continental rubber'), (2,'EnergyRods','5 carbon-infused'),
(2,'Weight','196g (size 9)'), (2,'Drop','6mm'),
-- Predator League FG (id:3)
(3,'Upper','Hybridtouch synthetic'), (3,'Outsole','Controlframe FG'),
(3,'Stud type','Firm ground'), (3,'Closure','Lace-up'),
(3,'Weight','245g (size 9)'), (3,'Surface','Firm natural grass'),
-- Predator 26 Whiteout (id:4)
(4,'Upper','Premium synthetic'), (4,'Outsole','Controlframe FG'),
(4,'Stud type','TPU firm ground'), (4,'Closure','Lace-up'),
(4,'Weight','250g (size 9)'), (4,'Surface','Firm natural grass'),
-- Superstar (id:5)
(5,'Upper','Full-grain leather'), (5,'Toe cap','Rubber shell toe'),
(5,'Outsole','Rubber'), (5,'Closure','Lace-up'),
(5,'Weight','340g (size 9)'), (5,'Origin','Indonesia'),
-- MU (id:6)
(6,'Upper','Lightweight synthetic'), (6,'Outsole','Firm ground'),
(6,'Club','Manchester United FC'), (6,'Closure','Lace-up'),
(6,'Weight','240g (size 9)'), (6,'Edition','Club Limited'),
-- Bali (id:7)
(7,'Upper','Leather with suede overlays'), (7,'Outsole','Gum rubber'),
(7,'Closure','Lace-up'), (7,'Lining','Textile'),
(7,'Weight','310g (size 9)'), (7,'Origin','Indonesia'),
-- Lodon (id:8)
(8,'Upper','Premium suede'), (8,'Lining','Textile'),
(8,'Outsole','Gum rubber'), (8,'Closure','Lace-up'),
(8,'Weight','315g (size 9)'), (8,'Origin','Vietnam'),
-- Supernova Rise 3 (id:9)
(9,'Upper','Engineered mesh'), (9,'Midsole','DREAMSTRIKE+'),
(9,'Outsole','Traction rubber'), (9,'Closure','Lace-up'),
(9,'Weight','285g (size 9)'), (9,'Drop','10mm'),
-- Adistar Jellyfish (id:10)
(10,'Upper','Breathable mesh'), (10,'Midsole','REPETITOR+'),
(10,'Outsole','Continental rubber'), (10,'Closure','Lace-up'),
(10,'Weight','265g (size 7)'), (10,'Drop','8mm'),
-- F50 Adiframe (id:11)
(11,'Upper','Ultra-lightweight synthetic'), (11,'Outsole','SPRINTFRAME FG'),
(11,'Stud type','TPU speed studs'), (11,'Closure','Lace-up'),
(11,'Weight','185g (size 9)'), (11,'Surface','Firm natural grass'),
-- Predator League FG jpg (id:12)
(12,'Upper','Hybridtouch synthetic'), (12,'Outsole','Controlframe FG'),
(12,'Stud type','Firm ground'), (12,'Closure','Lace-up'),
(12,'Weight','248g (size 9)'), (12,'Surface','Firm natural grass');

-- ============================================================
-- TABEL 4: product_features (fitur tiap produk)
-- ============================================================
CREATE TABLE IF NOT EXISTS product_features (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  feature    TEXT NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO product_features (product_id, feature) VALUES
(1,'Premium suede upper for a soft, luxurious feel'),
(1,'Gum rubber outsole for grip and classic look'),
(1,'OrthoLite sockliner for all-day comfort'),
(2,'LIGHTSTRIKE PRO midsole for explosive energy return'),
(2,'5 carbon-infused EnergyRods for propulsion'),
(2,'Continental rubber outsole for wet and dry grip'),
(3,'Hybridtouch upper for a soft, responsive touch'),
(3,'Rubber zone elements for enhanced ball control'),
(3,'Controlframe outsole for stability and traction'),
(4,'All-white premium synthetic upper'),
(4,'Controlframe outsole for superior traction'),
(5,'Full-grain leather upper for durability and style'),
(5,'Iconic rubber shell toe — the original design since 1969'),
(6,'Official Manchester United club crest embroidery'),
(6,'Lightweight synthetic upper for agile movement'),
(7,'Leather upper with suede overlays for premium texture'),
(7,'Gum rubber outsole for grip and classic finish'),
(8,'Premium suede upper in a versatile neutral colorway'),
(8,'Low-profile silhouette for easy styling'),
(9,'DREAMSTRIKE+ midsole for responsive, cushioned comfort'),
(9,'Reflective details for low-light visibility'),
(10,'REPETITOR+ midsole for consistent long-distance cushioning'),
(10,'Anatomical last for a women-specific fit'),
(11,'Ultra-lightweight upper for unrestricted speed'),
(11,'SPRINTFRAME outsole for explosive traction'),
(12,'Hybridtouch upper for superior ball feel and control'),
(12,'Controlframe outsole for stability in all directions');

-- ============================================================
-- TABEL 5: orders (data pesanan masuk)
-- ============================================================
CREATE TABLE IF NOT EXISTS orders (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  order_number VARCHAR(30)  NOT NULL UNIQUE,
  customer_name VARCHAR(100) NOT NULL,
  customer_email VARCHAR(100) NOT NULL,
  total_idr    DECIMAL(15,0) NOT NULL,
  total_items  INT NOT NULL,
  via          ENUM('whatsapp','gmail') NOT NULL,
  status       ENUM('pending','confirmed','shipped','done') DEFAULT 'pending',
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- TABEL 6: order_items (detail item dalam pesanan)
-- ============================================================
CREATE TABLE IF NOT EXISTS order_items (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  order_id   INT NOT NULL,
  product_id INT NOT NULL,
  qty        INT NOT NULL DEFAULT 1,
  price_idr  DECIMAL(15,0) NOT NULL,
  subtotal   DECIMAL(15,0) NOT NULL,
  FOREIGN KEY (order_id)   REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- ============================================================
-- CEK HASIL
-- ============================================================
SELECT 'categories' AS tabel, COUNT(*) AS jumlah_data FROM categories
UNION ALL
SELECT 'products',    COUNT(*) FROM products
UNION ALL
SELECT 'product_specs', COUNT(*) FROM product_specs
UNION ALL
SELECT 'product_features', COUNT(*) FROM product_features
UNION ALL
SELECT 'orders',      COUNT(*) FROM orders
UNION ALL
SELECT 'order_items', COUNT(*) FROM order_items;
