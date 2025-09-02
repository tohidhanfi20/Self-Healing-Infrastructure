from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import json
import uuid
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# Configuration
app.config['STRIPE_SECRET_KEY'] = os.environ.get('STRIPE_SECRET_KEY', 'sk_test_your_stripe_test_key')

# Database initialization
def init_db():
    conn = sqlite3.connect('payments.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS payments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            payment_id TEXT UNIQUE NOT NULL,
            user_id INTEGER NOT NULL,
            order_id TEXT NOT NULL,
            amount REAL NOT NULL,
            currency TEXT DEFAULT 'USD',
            status TEXT DEFAULT 'pending',
            payment_method TEXT NOT NULL,
            payment_details TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id TEXT UNIQUE NOT NULL,
            user_id INTEGER NOT NULL,
            total_amount REAL NOT NULL,
            status TEXT DEFAULT 'pending',
            shipping_address TEXT,
            billing_address TEXT,
            items TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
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
        conn = sqlite3.connect('payments.db')
        cursor = conn.cursor()
        cursor.execute('SELECT 1')
        db_status = 'healthy'
        conn.close()
    except Exception as e:
        db_status = f'unhealthy: {str(e)}'
    
    return jsonify({
        'status': 'healthy',
        'service': 'payment',
        'timestamp': datetime.now().isoformat(),
        'database': db_status,
        'version': '1.0.0'
    })

@app.route('/create-payment-intent', methods=['POST'])
def create_payment_intent():
    try:
        data = request.get_json()
        amount = data.get('amount')
        currency = data.get('currency', 'USD')
        user_id = data.get('user_id')
        
        if not amount or not user_id:
            return jsonify({'error': 'Amount and user_id are required'}), 400
        
        # Generate payment intent ID
        payment_intent_id = str(uuid.uuid4())
        
        # In a real implementation, you would integrate with Stripe here
        # For now, we'll simulate the payment intent creation
        
        payment_intent = {
            'id': payment_intent_id,
            'amount': amount,
            'currency': currency,
            'status': 'requires_payment_method',
            'client_secret': f'pi_{payment_intent_id}_secret_{uuid.uuid4()}'
        }
        
        return jsonify(payment_intent), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/process-payment', methods=['POST'])
def process_payment():
    try:
        data = request.get_json()
        payment_intent_id = data.get('payment_intent_id')
        user_id = data.get('user_id')
        order_id = data.get('order_id')
        amount = data.get('amount')
        payment_method = data.get('payment_method', 'credit_card')
        
        if not all([payment_intent_id, user_id, order_id, amount]):
            return jsonify({'error': 'Missing required fields'}), 400
        
        # Generate payment ID
        payment_id = str(uuid.uuid4())
        
        # Simulate payment processing
        # In a real implementation, you would verify the payment with Stripe
        payment_status = 'succeeded'  # Simulate successful payment
        
        conn = sqlite3.connect('payments.db')
        cursor = conn.cursor()
        
        # Store payment record
        cursor.execute('''
            INSERT INTO payments (payment_id, user_id, order_id, amount, payment_method, status, payment_details)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (
            payment_id, user_id, order_id, amount, payment_method, payment_status,
            json.dumps({'payment_intent_id': payment_intent_id})
        ))
        
        # Update order status
        cursor.execute('''
            UPDATE orders 
            SET status = ?, updated_at = CURRENT_TIMESTAMP 
            WHERE order_id = ?
        ''', ('paid', order_id))
        
        conn.commit()
        conn.close()
        
        return jsonify({
            'payment_id': payment_id,
            'status': payment_status,
            'message': 'Payment processed successfully'
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/create-order', methods=['POST'])
def create_order():
    try:
        data = request.get_json()
        user_id = data.get('user_id')
        total_amount = data.get('total_amount')
        items = data.get('items', [])
        shipping_address = data.get('shipping_address')
        billing_address = data.get('billing_address')
        
        if not all([user_id, total_amount]):
            return jsonify({'error': 'User ID and total amount are required'}), 400
        
        # Generate order ID
        order_id = f"ORD-{datetime.now().strftime('%Y%m%d')}-{str(uuid.uuid4())[:8].upper()}"
        
        conn = sqlite3.connect('payments.db')
        cursor = conn.cursor()
        
        # Create order
        cursor.execute('''
            INSERT INTO orders (order_id, user_id, total_amount, items, shipping_address, billing_address)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (
            order_id, user_id, total_amount, json.dumps(items),
            json.dumps(shipping_address), json.dumps(billing_address)
        ))
        
        conn.commit()
        conn.close()
        
        return jsonify({
            'order_id': order_id,
            'status': 'created',
            'message': 'Order created successfully'
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/orders/<int:user_id>', methods=['GET'])
def get_user_orders(user_id):
    try:
        conn = sqlite3.connect('payments.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT order_id, total_amount, status, created_at, items
            FROM orders 
            WHERE user_id = ?
            ORDER BY created_at DESC
        ''', (user_id,))
        
        orders = cursor.fetchall()
        conn.close()
        
        result = []
        for order in orders:
            result.append({
                'order_id': order[0],
                'total_amount': order[1],
                'status': order[2],
                'created_at': order[3],
                'items': json.loads(order[4]) if order[4] else []
            })
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/order/<order_id>', methods=['GET'])
def get_order(order_id):
    try:
        conn = sqlite3.connect('payments.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT order_id, user_id, total_amount, status, shipping_address, 
                   billing_address, items, created_at, updated_at
            FROM orders 
            WHERE order_id = ?
        ''', (order_id,))
        
        order = cursor.fetchone()
        conn.close()
        
        if not order:
            return jsonify({'error': 'Order not found'}), 404
        
        result = {
            'order_id': order[0],
            'user_id': order[1],
            'total_amount': order[2],
            'status': order[3],
            'shipping_address': json.loads(order[4]) if order[4] else {},
            'billing_address': json.loads(order[5]) if order[5] else {},
            'items': json.loads(order[6]) if order[6] else [],
            'created_at': order[7],
            'updated_at': order[8]
        }
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/payment/<payment_id>', methods=['GET'])
def get_payment(payment_id):
    try:
        conn = sqlite3.connect('payments.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT payment_id, user_id, order_id, amount, currency, status, 
                   payment_method, payment_details, created_at, updated_at
            FROM payments 
            WHERE payment_id = ?
        ''', (payment_id,))
        
        payment = cursor.fetchone()
        conn.close()
        
        if not payment:
            return jsonify({'error': 'Payment not found'}), 404
        
        result = {
            'payment_id': payment[0],
            'user_id': payment[1],
            'order_id': payment[2],
            'amount': payment[3],
            'currency': payment[4],
            'status': payment[5],
            'payment_method': payment[6],
            'payment_details': json.loads(payment[7]) if payment[7] else {},
            'created_at': payment[8],
            'updated_at': payment[9]
        }
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/refund/<payment_id>', methods=['POST'])
def refund_payment(payment_id):
    try:
        data = request.get_json()
        amount = data.get('amount')  # Optional, if not provided, refund full amount
        
        conn = sqlite3.connect('payments.db')
        cursor = conn.cursor()
        
        # Get payment details
        cursor.execute('SELECT amount, status FROM payments WHERE payment_id = ?', (payment_id,))
        payment = cursor.fetchone()
        
        if not payment:
            conn.close()
            return jsonify({'error': 'Payment not found'}), 404
        
        if payment[1] != 'succeeded':
            conn.close()
            return jsonify({'error': 'Payment cannot be refunded'}), 400
        
        # In a real implementation, you would process the refund with Stripe
        # For now, we'll simulate the refund
        
        refund_amount = amount if amount else payment[0]
        
        # Update payment status
        cursor.execute('''
            UPDATE payments 
            SET status = ?, updated_at = CURRENT_TIMESTAMP 
            WHERE payment_id = ?
        ''', ('refunded', payment_id))
        
        conn.commit()
        conn.close()
        
        return jsonify({
            'payment_id': payment_id,
            'refund_amount': refund_amount,
            'status': 'refunded',
            'message': 'Payment refunded successfully'
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5007, debug=True)
