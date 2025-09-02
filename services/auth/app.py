from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import jwt
import bcrypt
from datetime import datetime, timedelta
import os
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Configuration
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'your-secret-key-here')
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'your-jwt-secret-key')

# Database initialization
def init_db():
    conn = sqlite3.connect('auth.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            name TEXT NOT NULL,
            phone TEXT,
            address TEXT,
            date_of_birth TEXT,
            gender TEXT,
            join_date TEXT DEFAULT CURRENT_TIMESTAMP,
            total_orders INTEGER DEFAULT 0,
            total_spent REAL DEFAULT 0.0,
            preferences TEXT DEFAULT '{"emailNotifications": true, "smsNotifications": true, "marketingEmails": false, "newsletter": false}'
        )
    ''')
    conn.commit()
    conn.close()

# Initialize database
init_db()

def generate_token(user_id):
    """Generate JWT token for user"""
    payload = {
        'user_id': user_id,
        'exp': datetime.utcnow() + timedelta(days=1)
    }
    return jwt.encode(payload, app.config['JWT_SECRET_KEY'], algorithm='HS256')

def verify_token(token):
    """Verify JWT token"""
    try:
        payload = jwt.decode(token, app.config['JWT_SECRET_KEY'], algorithms=['HS256'])
        return payload['user_id']
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None

@app.route('/health', methods=['GET'])
def health_check():
    try:
        # Test database connection
        conn = sqlite3.connect('auth.db')
        cursor = conn.cursor()
        cursor.execute('SELECT 1')
        db_status = 'healthy'
        conn.close()
    except Exception as e:
        db_status = f'unhealthy: {str(e)}'
    
    return jsonify({
        'status': 'healthy',
        'service': 'auth',
        'timestamp': datetime.now().isoformat(),
        'database': db_status,
        'version': '1.0.0'
    })

@app.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['username', 'email', 'password', 'name']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        # Hash password
        password_hash = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())
        
        conn = sqlite3.connect('auth.db')
        cursor = conn.cursor()
        
        # Check if user already exists
        cursor.execute('SELECT id FROM users WHERE username = ? OR email = ?', 
                      (data['username'], data['email']))
        if cursor.fetchone():
            conn.close()
            return jsonify({'error': 'Username or email already exists'}), 409
        
        # Insert new user
        cursor.execute('''
            INSERT INTO users (username, email, password_hash, name, phone, address, date_of_birth, gender)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            data['username'], data['email'], password_hash.decode('utf-8'),
            data['name'], data.get('phone', ''), data.get('address', ''),
            data.get('date_of_birth', ''), data.get('gender', '')
        ))
        
        user_id = cursor.lastrowid
        conn.commit()
        conn.close()
        
        # Generate token
        token = generate_token(user_id)
        
        return jsonify({
            'message': 'User registered successfully',
            'token': token,
            'user_id': user_id
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        
        if not data.get('username') or not data.get('password'):
            return jsonify({'error': 'Username and password are required'}), 400
        
        conn = sqlite3.connect('auth.db')
        cursor = conn.cursor()
        
        # Get user by username or email
        cursor.execute('SELECT * FROM users WHERE username = ? OR email = ?', 
                      (data['username'], data['username']))
        user = cursor.fetchone()
        conn.close()
        
        if not user:
            return jsonify({'error': 'Invalid credentials'}), 401
        
        # Verify password
        if not bcrypt.checkpw(data['password'].encode('utf-8'), user[3].encode('utf-8')):
            return jsonify({'error': 'Invalid credentials'}), 401
        
        # Generate token
        token = generate_token(user[0])
        
        # Return user data
        user_data = {
            'id': user[0],
            'username': user[1],
            'email': user[2],
            'name': user[4],
            'phone': user[5],
            'address': user[6],
            'date_of_birth': user[7],
            'gender': user[8],
            'join_date': user[9],
            'total_orders': user[10],
            'total_spent': user[11],
            'preferences': user[12]
        }
        
        return jsonify({
            'message': 'Login successful',
            'token': token,
            'user': user_data
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/profile', methods=['GET'])
def get_profile():
    try:
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'Authorization header required'}), 401
        
        token = auth_header.split(' ')[1]
        user_id = verify_token(token)
        
        if not user_id:
            return jsonify({'error': 'Invalid or expired token'}), 401
        
        conn = sqlite3.connect('auth.db')
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM users WHERE id = ?', (user_id,))
        user = cursor.fetchone()
        conn.close()
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        user_data = {
            'id': user[0],
            'username': user[1],
            'email': user[2],
            'name': user[4],
            'phone': user[5],
            'address': user[6],
            'date_of_birth': user[7],
            'gender': user[8],
            'join_date': user[9],
            'total_orders': user[10],
            'total_spent': user[11],
            'preferences': user[12]
        }
        
        return jsonify(user_data), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/profile', methods=['PUT'])
def update_profile():
    try:
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'Authorization header required'}), 401
        
        token = auth_header.split(' ')[1]
        user_id = verify_token(token)
        
        if not user_id:
            return jsonify({'error': 'Invalid or expired token'}), 401
        
        data = request.get_json()
        
        conn = sqlite3.connect('auth.db')
        cursor = conn.cursor()
        
        # Update user data
        cursor.execute('''
            UPDATE users 
            SET name = ?, phone = ?, address = ?, date_of_birth = ?, gender = ?, preferences = ?
            WHERE id = ?
        ''', (
            data.get('name', ''), data.get('phone', ''), data.get('address', ''),
            data.get('date_of_birth', ''), data.get('gender', ''), 
            data.get('preferences', '{}'), user_id
        ))
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Profile updated successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/verify', methods=['POST'])
def verify_token_endpoint():
    try:
        data = request.get_json()
        token = data.get('token')

        if not token:
            return jsonify({'error': 'Token is required'}), 400
        
        user_id = verify_token(token)

        if not user_id:
            return jsonify({'valid': False}), 401

        return jsonify({'valid': True, 'user_id': user_id}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/facebook', methods=['POST'])
def facebook_auth():
    try:
        data = request.get_json()
        access_token = data.get('access_token')
        
        if not access_token:
            return jsonify({'error': 'Facebook access token required'}), 400
        
        # Simulate Facebook API call (in production, you'd call Facebook Graph API)
        # For demo purposes, we'll create a mock user
        facebook_user_id = f"fb_{hash(access_token) % 1000000}"
        
        conn = sqlite3.connect('auth.db')
        cursor = conn.cursor()
        
        # Check if user already exists
        cursor.execute('SELECT * FROM users WHERE username = ?', (f"fb_{facebook_user_id}",))
        existing_user = cursor.fetchone()
        
        if existing_user:
            # User exists, generate token
            token = generate_token(existing_user[0])
            conn.close()
            return jsonify({
                'message': 'Facebook login successful',
                'token': token,
                'user_id': existing_user[0]
            }), 200
        
        # Create new user
        cursor.execute('''
            INSERT INTO users (username, email, password_hash, name, phone, address, date_of_birth, gender)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            f"fb_{facebook_user_id}", f"fb_{facebook_user_id}@facebook.com", 
            "facebook_oauth", f"Facebook User {facebook_user_id}", '', '', '', ''
        ))
        
        user_id = cursor.lastrowid
        conn.commit()
        conn.close()
        
        # Generate token
        token = generate_token(user_id)
        
        return jsonify({
            'message': 'Facebook registration successful',
            'token': token,
            'user_id': user_id
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/google', methods=['POST'])
def google_auth():
    try:
        data = request.get_json()
        id_token = data.get('id_token')
        
        if not id_token:
            return jsonify({'error': 'Google ID token required'}), 400
        
        # Simulate Google API call (in production, you'd verify with Google)
        # For demo purposes, we'll create a mock user
        google_user_id = f"google_{hash(id_token) % 1000000}"
        
        conn = sqlite3.connect('auth.db')
        cursor = conn.cursor()
        
        # Check if user already exists
        cursor.execute('SELECT * FROM users WHERE username = ?', (f"google_{google_user_id}",))
        existing_user = cursor.fetchone()
        
        if existing_user:
            # User exists, generate token
            token = generate_token(existing_user[0])
            conn.close()
            return jsonify({
                'message': 'Google login successful',
                'token': token,
                'user_id': existing_user[0]
            }), 200
        
        # Create new user
        cursor.execute('''
            INSERT INTO users (username, email, password_hash, name, phone, address, date_of_birth, gender)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            f"google_{google_user_id}", f"google_{google_user_id}@google.com", 
            "google_oauth", f"Google User {google_user_id}", '', '', '', ''
        ))
        
        user_id = cursor.lastrowid
        conn.commit()
        conn.close()
        
        # Generate token
        token = generate_token(user_id)
        
        return jsonify({
            'message': 'Google registration successful',
            'token': token,
            'user_id': user_id
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    try:
        logger.info("Starting Auth Service on port 5004...")
        app.run(host='0.0.0.0', port=5004, debug=True)
    except KeyboardInterrupt:
        logger.info("Auth Service shutting down gracefully...")
    except Exception as e:
        logger.error(f"Auth Service failed to start: {e}")
        raise
