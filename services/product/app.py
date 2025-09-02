from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import json
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Database initialization
def init_db():
    conn = sqlite3.connect('products.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price REAL NOT NULL,
            original_price REAL,
            image TEXT,
            category TEXT NOT NULL,
            rating REAL DEFAULT 0.0,
            reviews INTEGER DEFAULT 0,
            in_stock BOOLEAN DEFAULT 1,
            description TEXT,
            features TEXT,
            colors TEXT,
            storage TEXT,
            slider_images TEXT
        )
    ''')
    conn.commit()
    conn.close()

# Initialize database
init_db()

# Sample products data
sample_products = [
    {
        'name': 'iPhone 15 Pro Max',
        'price': 1199,
        'original_price': 1299,
        'image': '/images/products/smartphones/iPhone15ProMaxwhite.jpeg',
        'category': 'Smartphones',
        'rating': 4.8,
        'reviews': 1247,
        'in_stock': True,
        'description': 'Latest iPhone with advanced camera system and A17 Pro chip',
        'features': json.dumps(['A17 Pro Chip', '48MP Camera', '5G', 'Face ID', 'MagSafe']),
        'colors': json.dumps([
            {'name': 'White', 'image': '/images/products/smartphones/iPhone15ProMaxwhite.jpeg'},
            {'name': 'Grey', 'image': '/images/products/smartphones/iPhone15ProMaxgrey.jpeg'}
        ]),
        'storage': json.dumps(['128GB', '256GB', '512GB', '1TB'])
    },
    {
        'name': 'Samsung Galaxy S24 Ultra',
        'price': 1299,
        'original_price': 1399,
        'image': '/images/products/smartphones/SamsungGalaxyS24Ultrapurple.jpeg',
        'category': 'Smartphones',
        'rating': 4.6,
        'reviews': 987,
        'in_stock': True,
        'description': 'Android flagship with S Pen and advanced AI features',
        'features': json.dumps(['S Pen', '200MP Camera', '5G', 'AI Features', 'Wireless Charging']),
        'colors': json.dumps([
            {'name': 'Purple', 'image': '/images/products/smartphones/SamsungGalaxyS24Ultrapurple.jpeg'},
            {'name': 'Grey', 'image': '/images/products/smartphones/SamsungGalaxyS24Ultragrey.jpeg'}
        ]),
        'storage': json.dumps(['256GB', '512GB', '1TB'])
    },
    {
        'name': 'MacBook Pro 16" M3',
        'price': 2499,
        'original_price': 2699,
        'image': '/images/products/laptops/MacBookPro16M3silver.jpg',
        'category': 'Laptops',
        'rating': 4.9,
        'reviews': 892,
        'in_stock': True,
        'description': 'Professional laptop with M3 chip for ultimate performance',
        'features': json.dumps(['M3 Chip', '16GB RAM', '512GB SSD', 'Retina Display', 'Touch Bar']),
        'colors': json.dumps([
            {'name': 'Silver', 'image': '/images/products/laptops/MacBookPro16M3silver.jpg'},
            {'name': 'Black', 'image': '/images/products/laptops/MacBookPro16M3Black.jpg'}
        ]),
        'storage': json.dumps(['512GB', '1TB', '2TB', '4TB'])
    },
    {
        'name': 'Dell XPS 15',
        'price': 1899,
        'original_price': 2099,
        'image': '/images/products/laptops/DellXPS15slider1.avif',
        'category': 'Laptops',
        'rating': 4.7,
        'reviews': 654,
        'in_stock': True,
        'description': 'Premium Windows laptop with stunning display and performance',
        'features': json.dumps(['Intel i7', '16GB RAM', '512GB SSD', '4K Display', 'Thunderbolt']),
        'colors': json.dumps([
            {'name': 'Silver', 'image': '/images/products/laptops/DellXPS15slider1.avif'}
        ]),
        'storage': json.dumps(['512GB', '1TB', '2TB']),
        'slider_images': json.dumps([
            '/images/products/laptops/DellXPS15slider1.avif',
            '/images/products/laptops/DellXPS15slider2.avif',
            '/images/products/laptops/DellXPS15slider3.avif',
            '/images/products/laptops/DellXPS15slider4.avif',
            '/images/products/laptops/DellXPS15slider5.avif'
        ])
    },
    {
        'name': 'Sony WH-1000XM5',
        'price': 399,
        'original_price': 449,
        'image': '/images/products/audio/SonyWH1000XM5black.webp',
        'category': 'Audio',
        'rating': 4.7,
        'reviews': 2156,
        'in_stock': True,
        'description': 'Premium noise-cancelling wireless headphones',
        'features': json.dumps(['Noise Cancelling', '30hr Battery', 'Quick Charge', 'Touch Controls', 'LDAC']),
        'colors': json.dumps([
            {'name': 'Black', 'image': '/images/products/audio/SonyWH1000XM5black.webp'},
            {'name': 'White', 'image': '/images/products/audio/SonyWH1000XM5white.webp'}
        ]),
        'storage': json.dumps(['N/A'])
    },
    {
        'name': 'Apple AirPods Pro 2',
        'price': 249,
        'original_price': 299,
        'image': '/images/products/audio/AppleAirPodsPro2slider1.jpg',
        'category': 'Audio',
        'rating': 4.8,
        'reviews': 1892,
        'in_stock': True,
        'description': 'Premium wireless earbuds with active noise cancellation',
        'features': json.dumps(['Active Noise Cancellation', 'Spatial Audio', 'Adaptive EQ', 'Sweat Resistant']),
        'colors': json.dumps([
            {'name': 'White', 'image': '/images/products/audio/AppleAirPodsPro2slider1.jpg'}
        ]),
        'storage': json.dumps(['N/A']),
        'slider_images': json.dumps([
            '/images/products/audio/AppleAirPodsPro2slider1.jpg',
            '/images/products/audio/AppleAirPodsPro2slider2.jpg',
            '/images/products/audio/AppleAirPodsPro2slider3.jpg',
            '/images/products/audio/AppleAirPodsPro2slider4.jpg',
            '/images/products/audio/AppleAirPodsPro2slider5.jpg',
            '/images/products/audio/AppleAirPodsPro2slider6.jpg',
            '/images/products/audio/AppleAirPodsPro2slider7.jpg'
        ])
    },
    {
        'name': 'PlayStation 5',
        'price': 499,
        'original_price': 599,
        'image': '/images/products/gaming/PlayStation5slider1.jpg',
        'category': 'Gaming',
        'rating': 4.8,
        'reviews': 3421,
        'in_stock': True,
        'description': 'Next-generation gaming console with lightning-fast loading',
        'features': json.dumps(['4K Gaming', 'Ray Tracing', '3D Audio', 'DualSense Controller', '825GB SSD']),
        'colors': json.dumps([{'name': 'White', 'image': '/images/products/gaming/PlayStation5slider1.jpg'}]),
        'storage': json.dumps(['825GB']),
        'slider_images': json.dumps([
            '/images/products/gaming/PlayStation5slider1.jpg',
            '/images/products/gaming/PlayStation5slider2.jpg',
            '/images/products/gaming/PlayStation5slider3.jpg',
            '/images/products/gaming/PlayStation5slider4.jpg'
        ])
    },
    {
        'name': 'Xbox Series X',
        'price': 499,
        'original_price': 549,
        'image': '/images/products/gaming/XboxSeriesXslider1.jpg',
        'category': 'Gaming',
        'rating': 4.7,
        'reviews': 2156,
        'in_stock': True,
        'description': 'Most powerful Xbox ever with 4K gaming and ray tracing',
        'features': json.dumps(['4K Gaming', 'Ray Tracing', '120 FPS', '1TB SSD', 'Backward Compatibility']),
        'colors': json.dumps([{'name': 'Black', 'image': '/images/products/gaming/XboxSeriesXslider1.jpg'}]),
        'storage': json.dumps(['1TB']),
        'slider_images': json.dumps([
            '/images/products/gaming/XboxSeriesXslider1.jpg',
            '/images/products/gaming/XboxSeriesXslider2.jpg',
            '/images/products/gaming/XboxSeriesXslider3.jpg',
            '/images/products/gaming/XboxSeriesXslider4.jpg'
        ])
    },
    {
        'name': 'Apple iPad Pro',
        'price': 1099,
        'original_price': 1199,
        'image': '/images/products/tablets/AppleiPadPrograyslider1.jpg',
        'category': 'Tablets',
        'rating': 4.9,
        'reviews': 1247,
        'in_stock': True,
        'description': 'Professional tablet with M2 chip and stunning display',
        'features': json.dumps(['M2 Chip', '12.9" Display', 'ProMotion', 'Apple Pencil', '5G']),
        'colors': json.dumps([
            {'name': 'Gray', 'image': '/images/products/tablets/AppleiPadPrograyslider1.jpg'},
            {'name': 'Silver', 'image': '/images/products/tablets/AppleiPadProsilverslider1.jpg'}
        ]),
        'storage': json.dumps(['128GB', '256GB', '512GB', '1TB', '2TB']),
        'slider_images': json.dumps([
            '/images/products/tablets/AppleiPadPrograyslider1.jpg',
            '/images/products/tablets/AppleiPadPrograyslider2.jpg',
            '/images/products/tablets/AppleiPadPrograyslider3.jpg',
            '/images/products/tablets/AppleiPadPrograyslider4.jpg'
        ])
    },
    {
        'name': 'Samsung Tab S9 Ultra',
        'price': 1199,
        'original_price': 1299,
        'image': '/images/products/tablets/SamsungTabS9Ultragraphiteslider1.png',
        'category': 'Tablets',
        'rating': 4.8,
        'reviews': 892,
        'in_stock': True,
        'description': 'Ultra-large tablet with S Pen and premium features',
        'features': json.dumps(['14.6" Display', 'S Pen', '5G', 'Premium Audio', 'Multi Window']),
        'colors': json.dumps([{'name': 'Graphite', 'image': '/images/products/tablets/SamsungTabS9Ultragraphiteslider1.png'}]),
        'storage': json.dumps(['256GB', '512GB', '1TB']),
        'slider_images': json.dumps([
            '/images/products/tablets/SamsungTabS9Ultragraphiteslider1.png',
            '/images/products/tablets/SamsungTabS9Ultragraphiteslider2.png',
            '/images/products/tablets/SamsungTabS9Ultragraphiteslider3.png',
            '/images/products/tablets/SamsungTabS9Ultragraphiteslider4.png'
        ])
    },
    {
        'name': 'Apple Watch Series 9',
        'price': 399,
        'original_price': 449,
        'image': '/images/products/wearables/AppleWatch9slider1.jpg',
        'category': 'Wearables',
        'rating': 4.8,
        'reviews': 2156,
        'in_stock': True,
        'description': 'Advanced smartwatch with health monitoring and fitness tracking',
        'features': json.dumps(['Heart Rate Monitor', 'ECG', 'Blood Oxygen', 'GPS', 'Water Resistant']),
        'colors': json.dumps([{'name': 'Aluminum', 'image': '/images/products/wearables/AppleWatch9slider1.jpg'}]),
        'storage': json.dumps(['32GB']),
        'slider_images': json.dumps([
            '/images/products/wearables/AppleWatch9slider1.jpg',
            '/images/products/wearables/AppleWatch9slider2.jpg',
            '/images/products/wearables/AppleWatch9slider3.jpg',
            '/images/products/wearables/AppleWatch9slider4.jpg'
        ])
    },
    {
        'name': 'Samsung Galaxy Watch 6',
        'price': 349,
        'original_price': 399,
        'image': '/images/products/wearables/SamsungWatch6slider1.jpg',
        'category': 'Wearables',
        'rating': 4.7,
        'reviews': 1247,
        'in_stock': True,
        'description': 'Premium Android smartwatch with advanced health features',
        'features': json.dumps(['Heart Rate', 'Blood Pressure', 'ECG', 'GPS', '5ATM Water Resistant']),
        'colors': json.dumps([{'name': 'Black', 'image': '/images/products/wearables/SamsungWatch6slider1.jpg'}]),
        'storage': json.dumps(['16GB']),
        'slider_images': json.dumps([
            '/images/products/wearables/SamsungWatch6slider1.jpg',
            '/images/products/wearables/SamsungWatch6slider2.jpg',
            '/images/products/wearables/SamsungWatch6slider3.jpg',
            '/images/products/wearables/SamsungWatch6slider4.jpg'
        ])
    },
    {
        'name': 'DJI Air 2S',
        'price': 999,
        'original_price': 1199,
        'image': '/images/products/drones/DJIAir2Sslider1.jpg',
        'category': 'Drones',
        'rating': 4.8,
        'reviews': 892,
        'in_stock': True,
        'description': 'Professional drone with 1-inch sensor and 5.4K video',
        'features': json.dumps(['1" Sensor', '5.4K Video', '31min Flight', 'O3 Transmission', '4K/60fps']),
        'colors': json.dumps([{'name': 'Gray', 'image': '/images/products/drones/DJIAir2Sslider1.jpg'}]),
        'storage': json.dumps(['8GB Internal + SD Card']),
        'slider_images': json.dumps([
            '/images/products/drones/DJIAir2Sslider1.jpg',
            '/images/products/drones/DJIAir2Sslider2.jpg',
            '/images/products/drones/DJIAir2Sslider3.jpg',
            '/images/products/drones/DJIAir2Sslider4.jpg'
        ])
    },
    {
        'name': 'DJI Mini 3 Pro',
        'price': 759,
        'original_price': 899,
        'image': '/images/products/drones/DJIMini3Proslider1.jpg',
        'category': 'Drones',
        'rating': 4.7,
        'reviews': 1247,
        'in_stock': True,
        'description': 'Ultra-lightweight drone with 4K video and obstacle avoidance',
        'features': json.dumps(['249g Weight', '4K Video', '34min Flight', 'Obstacle Avoidance', 'Vertical Video']),
        'colors': json.dumps([{'name': 'Gray', 'image': '/images/products/drones/DJIMini3Proslider1.jpg'}]),
        'storage': json.dumps(['8GB Internal + SD Card']),
        'slider_images': json.dumps([
            '/images/products/drones/DJIMini3Proslider1.jpg',
            '/images/products/drones/DJIMini3Proslider2.jpg',
            '/images/products/drones/DJIMini3Proslider3.jpg',
            '/images/products/drones/DJIMini3Proslider4.jpg'
        ])
    }
]

def populate_sample_data():
    """Populate database with sample products if empty"""
    conn = sqlite3.connect('products.db')
    cursor = conn.cursor()
    
    # Check if products table is empty
    cursor.execute('SELECT COUNT(*) FROM products')
    count = cursor.fetchone()[0]
    
    if count == 0:
        for product in sample_products:
            cursor.execute('''
                INSERT INTO products (name, price, original_price, image, category, rating, reviews, 
                                   in_stock, description, features, colors, storage, slider_images)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                product['name'], product['price'], product['original_price'], product['image'],
                product['category'], product['rating'], product['reviews'], product['in_stock'],
                product['description'], product['features'], product['colors'], product['storage'],
                product.get('slider_images', '[]')
            ))
        
        conn.commit()
    
    conn.close()

# Populate sample data
populate_sample_data()

@app.route('/health', methods=['GET'])
def health_check():
    try:
        # Test database connection
        conn = sqlite3.connect('products.db')
        cursor = conn.cursor()
        cursor.execute('SELECT 1')
        db_status = 'healthy'
        conn.close()
    except Exception as e:
        db_status = f'unhealthy: {str(e)}'
    
    return jsonify({
        'status': 'healthy',
        'service': 'product',
        'timestamp': datetime.now().isoformat(),
        'database': db_status,
        'version': '1.0.0'
    })

@app.route('/products', methods=['GET'])
def get_products():
    try:
        # Get query parameters
        category = request.args.get('category')
        search = request.args.get('search')
        sort_by = request.args.get('sort_by', 'featured')
        limit = request.args.get('limit', type=int)
        
        conn = sqlite3.connect('products.db')
        cursor = conn.cursor()
        
        # Build query
        query = 'SELECT * FROM products WHERE 1=1'
        params = []
        
        if category and category != 'All Products':
            query += ' AND category = ?'
            params.append(category)
        
        if search:
            query += ' AND (name LIKE ? OR description LIKE ?)'
            params.extend([f'%{search}%', f'%{search}%'])
        
        # Add sorting
        if sort_by == 'price-low':
            query += ' ORDER BY price ASC'
        elif sort_by == 'price-high':
            query += ' ORDER BY price DESC'
        elif sort_by == 'rating':
            query += ' ORDER BY rating DESC'
        elif sort_by == 'newest':
            query += ' ORDER BY id DESC'
        else:
            query += ' ORDER BY id ASC'
        
        if limit:
            query += ' LIMIT ?'
            params.append(limit)
        
        cursor.execute(query, params)
        products = cursor.fetchall()
        conn.close()
        
        # Convert to JSON format
        result = []
        for product in products:
            result.append({
                'id': product[0],
                'name': product[1],
                'price': product[2],
                'original_price': product[3],
                'image': product[4],
                'category': product[5],
                'rating': product[6],
                'reviews': product[7],
                'in_stock': bool(product[8]),
                'description': product[9],
                'features': json.loads(product[10]) if product[10] else [],
                'colors': json.loads(product[11]) if product[11] else [],
                'storage': json.loads(product[12]) if product[12] else [],
                'slider_images': json.loads(product[13]) if product[13] else []
            })
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    try:
        conn = sqlite3.connect('products.db')
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM products WHERE id = ?', (product_id,))
        product = cursor.fetchone()
        conn.close()
        
        if not product:
            return jsonify({'error': 'Product not found'}), 404
        
        result = {
            'id': product[0],
            'name': product[1],
            'price': product[2],
            'original_price': product[3],
            'image': product[4],
            'category': product[5],
            'rating': product[6],
            'reviews': product[7],
            'in_stock': bool(product[8]),
            'description': product[9],
            'features': json.loads(product[10]) if product[10] else [],
            'colors': json.loads(product[11]) if product[11] else [],
            'storage': json.loads(product[12]) if product[12] else [],
            'slider_images': json.loads(product[13]) if product[13] else []
        }
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/categories', methods=['GET'])
def get_categories():
    try:
        conn = sqlite3.connect('products.db')
        cursor = conn.cursor()
        cursor.execute('''
            SELECT category, COUNT(*) as count 
            FROM products 
            GROUP BY category 
            ORDER BY category
        ''')
        categories = cursor.fetchall()
        conn.close()
        
        result = [{'name': cat[0], 'count': cat[1]} for cat in categories]
        result.insert(0, {'name': 'All Products', 'count': sum(cat[1] for cat in categories)})
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/products/search', methods=['GET'])
def search_products():
    try:
        query = request.args.get('q', '')
        if not query:
            return jsonify([]), 200
        
        conn = sqlite3.connect('products.db')
        cursor = conn.cursor()
        cursor.execute('''
            SELECT * FROM products 
            WHERE name LIKE ? OR description LIKE ? OR category LIKE ?
            LIMIT 10
        ''', [f'%{query}%', f'%{query}%', f'%{query}%'])
        products = cursor.fetchall()
        conn.close()
        
        result = []
        for product in products:
            result.append({
                'id': product[0],
                'name': product[1],
                'price': product[2],
                'image': product[4],
                'category': product[5]
            })
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5005, debug=True)
