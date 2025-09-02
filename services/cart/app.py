from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import json
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Database initialization
def init_db():
    conn = sqlite3.connect('cart.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS carts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL DEFAULT 1,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(user_id, product_id)
        )
    ''')
    conn.commit()
    conn.close()

# Initialize database
init_db()

@app.route('/health', methods=['GET'])
def health_check():
    try:
        # Test database connection
        conn = sqlite3.connect('cart.db')
        cursor = conn.cursor()
        cursor.execute('SELECT 1')
        db_status = 'healthy'
        conn.close()
    except Exception as e:
        db_status = f'unhealthy: {str(e)}'
    
    return jsonify({
        'status': 'healthy',
        'service': 'cart',
        'timestamp': datetime.now().isoformat(),
        'database': db_status,
        'version': '1.0.0'
    })

@app.route('/cart/<int:user_id>', methods=['GET'])
def get_cart(user_id):
    try:
        conn = sqlite3.connect('cart.db')
        cursor = conn.cursor()
        
        # Get cart items with product details
        cursor.execute('''
            SELECT c.id, c.product_id, c.quantity, c.created_at, c.updated_at,
                   p.name, p.price, p.image, p.category
            FROM carts c
            LEFT JOIN products p ON c.product_id = p.id
            WHERE c.user_id = ?
        ''', (user_id,))
        
        cart_items = cursor.fetchall()
        conn.close()
        
        result = []
        for item in cart_items:
            result.append({
                'id': item[0],
                'product_id': item[1],
                'quantity': item[2],
                'created_at': item[3],
                'updated_at': item[4],
                'name': item[5],
                'price': item[6],
                'image': item[7],
                'category': item[8]
            })
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/cart/<int:user_id>/add', methods=['POST'])
def add_to_cart(user_id):
    try:
        data = request.get_json()
        product_id = data.get('product_id')
        quantity = data.get('quantity', 1)
        
        if not product_id:
            return jsonify({'error': 'Product ID is required'}), 400
        
        conn = sqlite3.connect('cart.db')
        cursor = conn.cursor()
        
        # Check if item already exists in cart
        cursor.execute('SELECT id, quantity FROM carts WHERE user_id = ? AND product_id = ?', 
                      (user_id, product_id))
        existing_item = cursor.fetchone()
        
        if existing_item:
            # Update quantity
            new_quantity = existing_item[1] + quantity
            cursor.execute('''
                UPDATE carts 
                SET quantity = ?, updated_at = CURRENT_TIMESTAMP 
                WHERE id = ?
            ''', (new_quantity, existing_item[0]))
        else:
            # Add new item
            cursor.execute('''
                INSERT INTO carts (user_id, product_id, quantity)
                VALUES (?, ?, ?)
            ''', (user_id, product_id, quantity))
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Item added to cart successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/cart/<int:user_id>/update', methods=['PUT'])
def update_cart_item(user_id):
    try:
        data = request.get_json()
        product_id = data.get('product_id')
        quantity = data.get('quantity')
        
        if not product_id or quantity is None:
            return jsonify({'error': 'Product ID and quantity are required'}), 400
        
        if quantity <= 0:
            # Remove item if quantity is 0 or negative
            return remove_from_cart(user_id, product_id)
        
        conn = sqlite3.connect('cart.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            UPDATE carts 
            SET quantity = ?, updated_at = CURRENT_TIMESTAMP 
            WHERE user_id = ? AND product_id = ?
        ''', (quantity, user_id, product_id))
        
        if cursor.rowcount == 0:
            conn.close()
            return jsonify({'error': 'Item not found in cart'}), 404
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Cart item updated successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/cart/<int:user_id>/remove/<int:product_id>', methods=['DELETE'])
def remove_from_cart(user_id, product_id):
    try:
        conn = sqlite3.connect('cart.db')
        cursor = conn.cursor()
        
        cursor.execute('DELETE FROM carts WHERE user_id = ? AND product_id = ?', 
                      (user_id, product_id))
        
        if cursor.rowcount == 0:
            conn.close()
            return jsonify({'error': 'Item not found in cart'}), 404
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Item removed from cart successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/cart/<int:user_id>/clear', methods=['DELETE'])
def clear_cart(user_id):
    try:
        conn = sqlite3.connect('cart.db')
        cursor = conn.cursor()
        
        cursor.execute('DELETE FROM carts WHERE user_id = ?', (user_id,))
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Cart cleared successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/cart/<int:user_id>/count', methods=['GET'])
def get_cart_count(user_id):
    try:
        conn = sqlite3.connect('cart.db')
        cursor = conn.cursor()
        
        cursor.execute('SELECT SUM(quantity) FROM carts WHERE user_id = ?', (user_id,))
        result = cursor.fetchone()
        conn.close()
        
        count = result[0] if result[0] else 0
        
        return jsonify({'count': count}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/cart/<int:user_id>/total', methods=['GET'])
def get_cart_total(user_id):
    try:
        conn = sqlite3.connect('cart.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT SUM(c.quantity * p.price) as total
            FROM carts c
            LEFT JOIN products p ON c.product_id = p.id
            WHERE c.user_id = ?
        ''', (user_id,))
        
        result = cursor.fetchone()
        conn.close()
        
        total = result[0] if result[0] else 0
        
        return jsonify({'total': total}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5006, debug=True)
