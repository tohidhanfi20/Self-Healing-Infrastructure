from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import json
from datetime import datetime, timedelta
import uuid

app = Flask(__name__)
CORS(app)

# Database initialization
def init_db():
    conn = sqlite3.connect('analytics.db')
    cursor = conn.cursor()
    
    # Page views tracking
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS page_views (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT NOT NULL,
            user_id INTEGER,
            page_url TEXT NOT NULL,
            page_title TEXT,
            referrer TEXT,
            user_agent TEXT,
            ip_address TEXT,
            timestamp TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # User interactions tracking
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS user_interactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT NOT NULL,
            user_id INTEGER,
            event_type TEXT NOT NULL,
            event_data TEXT,
            timestamp TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Product views tracking
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS product_views (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT NOT NULL,
            user_id INTEGER,
            product_id INTEGER NOT NULL,
            product_name TEXT,
            category TEXT,
            timestamp TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Sales analytics
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS sales_analytics (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id TEXT NOT NULL,
            user_id INTEGER NOT NULL,
            total_amount REAL NOT NULL,
            items_count INTEGER NOT NULL,
            category TEXT,
            timestamp TEXT DEFAULT CURRENT_TIMESTAMP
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
        conn = sqlite3.connect('analytics.db')
        cursor = conn.cursor()
        cursor.execute('SELECT 1')
        db_status = 'healthy'
        conn.close()
    except Exception as e:
        db_status = f'unhealthy: {str(e)}'
    
    return jsonify({
        'status': 'healthy',
        'service': 'analytics',
        'timestamp': datetime.now().isoformat(),
        'database': db_status,
        'version': '1.0.0'
    })

@app.route('/track/pageview', methods=['POST'])
def track_pageview():
    try:
        data = request.get_json()
        session_id = data.get('session_id')
        user_id = data.get('user_id')
        page_url = data.get('page_url')
        page_title = data.get('page_title')
        referrer = data.get('referrer')
        user_agent = request.headers.get('User-Agent')
        ip_address = request.remote_addr
        
        if not session_id or not page_url:
            return jsonify({'error': 'Session ID and page URL are required'}), 400
        
        conn = sqlite3.connect('analytics.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO page_views (session_id, user_id, page_url, page_title, referrer, user_agent, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (session_id, user_id, page_url, page_title, referrer, user_agent, ip_address))
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Page view tracked successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/track/interaction', methods=['POST'])
def track_interaction():
    try:
        data = request.get_json()
        session_id = data.get('session_id')
        user_id = data.get('user_id')
        event_type = data.get('event_type')
        event_data = data.get('event_data', {})
        
        if not session_id or not event_type:
            return jsonify({'error': 'Session ID and event type are required'}), 400
        
        conn = sqlite3.connect('analytics.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO user_interactions (session_id, user_id, event_type, event_data)
            VALUES (?, ?, ?, ?)
        ''', (session_id, user_id, event_type, json.dumps(event_data)))
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Interaction tracked successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/track/product-view', methods=['POST'])
def track_product_view():
    try:
        data = request.get_json()
        session_id = data.get('session_id')
        user_id = data.get('user_id')
        product_id = data.get('product_id')
        product_name = data.get('product_name')
        category = data.get('category')
        
        if not session_id or not product_id:
            return jsonify({'error': 'Session ID and product ID are required'}), 400
        
        conn = sqlite3.connect('analytics.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO product_views (session_id, user_id, product_id, product_name, category)
            VALUES (?, ?, ?, ?, ?)
        ''', (session_id, user_id, product_id, product_name, category))
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Product view tracked successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/track/sale', methods=['POST'])
def track_sale():
    try:
        data = request.get_json()
        order_id = data.get('order_id')
        user_id = data.get('user_id')
        total_amount = data.get('total_amount')
        items_count = data.get('items_count')
        category = data.get('category')
        
        if not all([order_id, user_id, total_amount, items_count]):
            return jsonify({'error': 'Order ID, user ID, total amount, and items count are required'}), 400
        
        conn = sqlite3.connect('analytics.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO sales_analytics (order_id, user_id, total_amount, items_count, category)
            VALUES (?, ?, ?, ?, ?)
        ''', (order_id, user_id, total_amount, items_count, category))
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Sale tracked successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/analytics/dashboard', methods=['GET'])
def get_dashboard_analytics():
    try:
        # Get date range from query parameters
        days = request.args.get('days', 30, type=int)
        start_date = datetime.now() - timedelta(days=days)
        
        conn = sqlite3.connect('analytics.db')
        cursor = conn.cursor()
        
        # Total page views
        cursor.execute('''
            SELECT COUNT(*) FROM page_views 
            WHERE timestamp >= ?
        ''', (start_date.isoformat(),))
        total_page_views = cursor.fetchone()[0]
        
        # Unique visitors
        cursor.execute('''
            SELECT COUNT(DISTINCT session_id) FROM page_views 
            WHERE timestamp >= ?
        ''', (start_date.isoformat(),))
        unique_visitors = cursor.fetchone()[0]
        
        # Total sales
        cursor.execute('''
            SELECT COUNT(*), SUM(total_amount) FROM sales_analytics 
            WHERE timestamp >= ?
        ''', (start_date.isoformat(),))
        sales_result = cursor.fetchone()
        total_orders = sales_result[0] or 0
        total_revenue = sales_result[1] or 0
        
        # Top products
        cursor.execute('''
            SELECT product_name, COUNT(*) as views 
            FROM product_views 
            WHERE timestamp >= ?
            GROUP BY product_id 
            ORDER BY views DESC 
            LIMIT 5
        ''', (start_date.isoformat(),))
        top_products = [{'name': row[0], 'views': row[1]} for row in cursor.fetchall()]
        
        # Top categories
        cursor.execute('''
            SELECT category, COUNT(*) as views 
            FROM product_views 
            WHERE timestamp >= ?
            GROUP BY category 
            ORDER BY views DESC 
            LIMIT 5
        ''', (start_date.isoformat(),))
        top_categories = [{'name': row[0], 'views': row[1]} for row in cursor.fetchall()]
        
        # Daily page views for chart
        cursor.execute('''
            SELECT DATE(timestamp) as date, COUNT(*) as views 
            FROM page_views 
            WHERE timestamp >= ?
            GROUP BY DATE(timestamp) 
            ORDER BY date
        ''', (start_date.isoformat(),))
        daily_views = [{'date': row[0], 'views': row[1]} for row in cursor.fetchall()]
        
        conn.close()
        
        return jsonify({
            'total_page_views': total_page_views,
            'unique_visitors': unique_visitors,
            'total_orders': total_orders,
            'total_revenue': total_revenue,
            'top_products': top_products,
            'top_categories': top_categories,
            'daily_views': daily_views
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/analytics/products', methods=['GET'])
def get_product_analytics():
    try:
        days = request.args.get('days', 30, type=int)
        start_date = datetime.now() - timedelta(days=days)
        
        conn = sqlite3.connect('analytics.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT product_name, category, COUNT(*) as views 
            FROM product_views 
            WHERE timestamp >= ?
            GROUP BY product_id 
            ORDER BY views DESC
        ''', (start_date.isoformat(),))
        
        products = [{'name': row[0], 'category': row[1], 'views': row[2]} for row in cursor.fetchall()]
        conn.close()
        
        return jsonify(products), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/analytics/sales', methods=['GET'])
def get_sales_analytics():
    try:
        days = request.args.get('days', 30, type=int)
        start_date = datetime.now() - timedelta(days=days)
        
        conn = sqlite3.connect('analytics.db')
        cursor = conn.cursor()
        
        # Daily sales
        cursor.execute('''
            SELECT DATE(timestamp) as date, COUNT(*) as orders, SUM(total_amount) as revenue 
            FROM sales_analytics 
            WHERE timestamp >= ?
            GROUP BY DATE(timestamp) 
            ORDER BY date
        ''', (start_date.isoformat(),))
        
        daily_sales = [{'date': row[0], 'orders': row[1], 'revenue': row[2]} for row in cursor.fetchall()]
        
        # Sales by category
        cursor.execute('''
            SELECT category, COUNT(*) as orders, SUM(total_amount) as revenue 
            FROM sales_analytics 
            WHERE timestamp >= ? AND category IS NOT NULL
            GROUP BY category 
            ORDER BY revenue DESC
        ''', (start_date.isoformat(),))
        
        sales_by_category = [{'category': row[0], 'orders': row[1], 'revenue': row[2]} for row in cursor.fetchall()]
        
        conn.close()
        
        return jsonify({
            'daily_sales': daily_sales,
            'sales_by_category': sales_by_category
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/analytics/user/<int:user_id>', methods=['GET'])
def get_user_analytics(user_id):
    try:
        conn = sqlite3.connect('analytics.db')
        cursor = conn.cursor()
        
        # User's page views
        cursor.execute('''
            SELECT page_url, page_title, timestamp 
            FROM page_views 
            WHERE user_id = ? 
            ORDER BY timestamp DESC 
            LIMIT 20
        ''', (user_id,))
        page_views = [{'url': row[0], 'title': row[1], 'timestamp': row[2]} for row in cursor.fetchall()]
        
        # User's product views
        cursor.execute('''
            SELECT product_name, category, timestamp 
            FROM product_views 
            WHERE user_id = ? 
            ORDER BY timestamp DESC 
            LIMIT 20
        ''', (user_id,))
        product_views = [{'name': row[0], 'category': row[1], 'timestamp': row[2]} for row in cursor.fetchall()]
        
        # User's interactions
        cursor.execute('''
            SELECT event_type, event_data, timestamp 
            FROM user_interactions 
            WHERE user_id = ? 
            ORDER BY timestamp DESC 
            LIMIT 20
        ''', (user_id,))
        interactions = [{'type': row[0], 'data': json.loads(row[1]), 'timestamp': row[2]} for row in cursor.fetchall()]
        
        conn.close()
        
        return jsonify({
            'page_views': page_views,
            'product_views': product_views,
            'interactions': interactions
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5008, debug=True)
