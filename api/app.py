from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
import os
import stripe
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import requests
import json
from datetime import datetime
import logging
from werkzeug.utils import secure_filename
import uuid

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Database Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///ecommerce.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')

# Initialize database
db = SQLAlchemy(app)
migrate = Migrate(app, db)

# File Upload Configuration
app.config['UPLOAD_FOLDER'] = './uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

# Ensure upload directory exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# Stripe Configuration
stripe.api_key = os.getenv('STRIPE_SECRET_KEY', 'sk_test_your_stripe_test_key')

# Email Configuration
SMTP_SERVER = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
SMTP_PORT = int(os.getenv('SMTP_PORT', '587'))
SMTP_USERNAME = os.getenv('SMTP_USERNAME', 'your-email@gmail.com')
SMTP_PASSWORD = os.getenv('SMTP_PASSWORD', 'your-app-password')

# Slack Configuration
SLACK_WEBHOOK_URL = os.getenv('SLACK_WEBHOOK_URL', 'https://hooks.slack.com/services/your/webhook/url')

# Database Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    name = db.Column(db.String(120), nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    orders = db.relationship('Order', backref='user', lazy=True)

class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    price = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(100))
    image_url = db.Column(db.String(500))
    stock_quantity = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Order(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    total_amount = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(50), default='pending')
    stripe_payment_intent_id = db.Column(db.String(255))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    items = db.relationship('OrderItem', backref='order', lazy=True)

class OrderItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.Integer, db.ForeignKey('order.id'), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'), nullable=False)
    quantity = db.Column(db.Integer, nullable=False)
    price = db.Column(db.Float, nullable=False)

# Utility Functions
def send_email(to_email, subject, body):
    """Send email notification"""
    try:
        msg = MIMEMultipart()
        msg['From'] = SMTP_USERNAME
        msg['To'] = to_email
        msg['Subject'] = subject
        
        msg.attach(MIMEText(body, 'html'))
        
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SMTP_USERNAME, SMTP_PASSWORD)
        text = msg.as_string()
        server.sendmail(SMTP_USERNAME, to_email, text)
        server.quit()
        
        logger.info(f"Email sent successfully to {to_email}")
        return True
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        return False

def send_slack_notification(message):
    """Send Slack notification"""
    try:
        payload = {
            "text": message,
            "username": "E-commerce Bot",
            "icon_emoji": ":shopping_cart:"
        }
        
        response = requests.post(SLACK_WEBHOOK_URL, json=payload)
        if response.status_code == 200:
            logger.info("Slack notification sent successfully")
            return True
        else:
            logger.error(f"Failed to send Slack notification: {response.status_code}")
            return False
    except Exception as e:
        logger.error(f"Failed to send Slack notification: {str(e)}")
        return False

# Health Check Endpoint
@app.route('/health')
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.utcnow().isoformat(),
        'service': 'ecommerce-api'
    })

# Authentication Endpoints
@app.route('/api/auth/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        
        # Check if user already exists
        existing_user = User.query.filter_by(email=data['email']).first()
        if existing_user:
            return jsonify({'error': 'User already exists'}), 400
        
        # Create new user (in production, hash the password)
        new_user = User(
            email=data['email'],
            name=data['name'],
            password_hash=data['password']  # In production, use bcrypt
        )
        
        db.session.add(new_user)
        db.session.commit()
        
        # Send welcome email
        welcome_email_body = f"""
        <h2>Welcome to TechStore!</h2>
        <p>Hi {data['name']},</p>
        <p>Thank you for registering with TechStore. Your account has been created successfully.</p>
        <p>Start shopping for the latest technology products!</p>
        <br>
        <p>Best regards,<br>TechStore Team</p>
        """
        send_email(data['email'], 'Welcome to TechStore!', welcome_email_body)
        
        # Send Slack notification
        send_slack_notification(f"🎉 New user registered: {data['email']}")
        
        return jsonify({
            'message': 'User registered successfully',
            'user_id': new_user.id
        }), 201
        
    except Exception as e:
        logger.error(f"Registration error: {str(e)}")
        return jsonify({'error': 'Registration failed'}), 500

@app.route('/api/auth/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        
        user = User.query.filter_by(email=data['email']).first()
        if user and user.password_hash == data['password']:  # In production, verify hash
            return jsonify({
                'message': 'Login successful',
                'user_id': user.id,
                'user_name': user.name,
                'user_email': user.email
            }), 200
        else:
            return jsonify({'error': 'Invalid credentials'}), 401
            
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        return jsonify({'error': 'Login failed'}), 500

# Product Endpoints
@app.route('/api/products', methods=['GET'])
def get_products():
    try:
        products = Product.query.all()
        return jsonify([{
            'id': p.id,
            'name': p.name,
            'description': p.description,
            'price': p.price,
            'category': p.category,
            'image_url': p.image_url,
            'stock_quantity': p.stock_quantity
        } for p in products]), 200
    except Exception as e:
        logger.error(f"Get products error: {str(e)}")
        return jsonify({'error': 'Failed to fetch products'}), 500

@app.route('/api/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    try:
        product = Product.query.get_or_404(product_id)
        return jsonify({
            'id': product.id,
            'name': product.name,
            'description': product.description,
            'price': product.price,
            'category': product.category,
            'image_url': product.image_url,
            'stock_quantity': product.stock_quantity
        }), 200
    except Exception as e:
        logger.error(f"Get product error: {str(e)}")
        return jsonify({'error': 'Failed to fetch product'}), 500

@app.route('/api/products', methods=['POST'])
def create_product():
    try:
        # Handle form data with image upload
        if request.content_type and 'multipart/form-data' in request.content_type:
            name = request.form.get('name')
            description = request.form.get('description')
            price = float(request.form.get('price', 0))
            category = request.form.get('category')
            stock_quantity = int(request.form.get('stock_quantity', 0))
            
            # Handle image upload
            image_url = None
            if 'image' in request.files:
                file = request.files['image']
                if file and file.filename != '' and allowed_file(file.filename):
                    file_extension = file.filename.rsplit('.', 1)[1].lower()
                    unique_filename = f"product_{uuid.uuid4().hex}.{file_extension}"
                    file_path = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
                    file.save(file_path)
                    image_url = f"/images/products/{unique_filename}"
        else:
            # Handle JSON data
            data = request.get_json()
            name = data.get('name')
            description = data.get('description')
            price = float(data.get('price', 0))
            category = data.get('category')
            stock_quantity = int(data.get('stock_quantity', 0))
            image_url = data.get('image_url')
        
        # Validate required fields
        if not name or not price:
            return jsonify({'error': 'Name and price are required'}), 400
        
        # Create new product
        new_product = Product(
            name=name,
            description=description,
            price=price,
            category=category,
            image_url=image_url,
            stock_quantity=stock_quantity
        )
        
        db.session.add(new_product)
        db.session.commit()
        
        logger.info(f"Product created: {new_product.name}")
        
        return jsonify({
            'message': 'Product created successfully',
            'product': {
                'id': new_product.id,
                'name': new_product.name,
                'description': new_product.description,
                'price': new_product.price,
                'category': new_product.category,
                'image_url': new_product.image_url,
                'stock_quantity': new_product.stock_quantity
            }
        }), 201
        
    except Exception as e:
        logger.error(f"Create product error: {str(e)}")
        return jsonify({'error': 'Failed to create product'}), 500

@app.route('/api/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    try:
        product = Product.query.get_or_404(product_id)
        
        # Handle form data with image upload
        if request.content_type and 'multipart/form-data' in request.content_type:
            product.name = request.form.get('name', product.name)
            product.description = request.form.get('description', product.description)
            product.price = float(request.form.get('price', product.price))
            product.category = request.form.get('category', product.category)
            product.stock_quantity = int(request.form.get('stock_quantity', product.stock_quantity))
            
            # Handle image upload
            if 'image' in request.files:
                file = request.files['image']
                if file and file.filename != '' and allowed_file(file.filename):
                    file_extension = file.filename.rsplit('.', 1)[1].lower()
                    unique_filename = f"product_{product_id}_{uuid.uuid4().hex}.{file_extension}"
                    file_path = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
                    file.save(file_path)
                    product.image_url = f"/images/products/{unique_filename}"
        else:
            # Handle JSON data
            data = request.get_json()
            product.name = data.get('name', product.name)
            product.description = data.get('description', product.description)
            product.price = float(data.get('price', product.price))
            product.category = data.get('category', product.category)
            product.stock_quantity = int(data.get('stock_quantity', product.stock_quantity))
            if 'image_url' in data:
                product.image_url = data.get('image_url')
        
        db.session.commit()
        
        logger.info(f"Product updated: {product.name}")
        
        return jsonify({
            'message': 'Product updated successfully',
            'product': {
                'id': product.id,
                'name': product.name,
                'description': product.description,
                'price': product.price,
                'category': product.category,
                'image_url': product.image_url,
                'stock_quantity': product.stock_quantity
            }
        }), 200
        
    except Exception as e:
        logger.error(f"Update product error: {str(e)}")
        return jsonify({'error': 'Failed to update product'}), 500

@app.route('/api/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    try:
        product = Product.query.get_or_404(product_id)
        
        # Delete associated image file if it exists
        if product.image_url and product.image_url.startswith('/images/products/'):
            image_filename = product.image_url.split('/')[-1]
            image_path = os.path.join(app.config['UPLOAD_FOLDER'], image_filename)
            if os.path.exists(image_path):
                os.remove(image_path)
                logger.info(f"Deleted image file: {image_filename}")
        
        db.session.delete(product)
        db.session.commit()
        
        logger.info(f"Product deleted: {product.name}")
        
        return jsonify({'message': 'Product deleted successfully'}), 200
        
    except Exception as e:
        logger.error(f"Delete product error: {str(e)}")
        return jsonify({'error': 'Failed to delete product'}), 500

# Order Endpoints
@app.route('/api/orders', methods=['POST'])
def create_order():
    try:
        data = request.get_json()
        
        # Calculate total amount
        total_amount = sum(item['price'] * item['quantity'] for item in data['items'])
        
        # Create order
        order = Order(
            user_id=data['user_id'],
            total_amount=total_amount,
            status='pending'
        )
        
        db.session.add(order)
        db.session.flush()  # Get the order ID
        
        # Create order items
        for item_data in data['items']:
            order_item = OrderItem(
                order_id=order.id,
                product_id=item_data['product_id'],
                quantity=item_data['quantity'],
                price=item_data['price']
            )
            db.session.add(order_item)
        
        db.session.commit()
        
        # Send order confirmation email
        user = User.query.get(data['user_id'])
        order_email_body = f"""
        <h2>Order Confirmation</h2>
        <p>Hi {user.name},</p>
        <p>Your order #{order.id} has been created successfully.</p>
        <p><strong>Total Amount:</strong> ${total_amount:.2f}</p>
        <p><strong>Status:</strong> {order.status}</p>
        <br>
        <p>We'll notify you once your order is processed.</p>
        <br>
        <p>Best regards,<br>TechStore Team</p>
        """
        send_email(user.email, f'Order Confirmation #{order.id}', order_email_body)
        
        # Send Slack notification
        send_slack_notification(f"🛒 New order created: #{order.id} by {user.email} - ${total_amount:.2f}")
        
        return jsonify({
            'message': 'Order created successfully',
            'order_id': order.id,
            'total_amount': total_amount
        }), 201
        
    except Exception as e:
        logger.error(f"Create order error: {str(e)}")
        return jsonify({'error': 'Failed to create order'}), 500

@app.route('/api/orders/<int:user_id>', methods=['GET'])
def get_user_orders(user_id):
    try:
        orders = Order.query.filter_by(user_id=user_id).all()
        return jsonify([{
            'id': order.id,
            'total_amount': order.total_amount,
            'status': order.status,
            'created_at': order.created_at.isoformat(),
            'items': [{
                'product_id': item.product_id,
                'quantity': item.quantity,
                'price': item.price
            } for item in order.items]
        } for order in orders]), 200
    except Exception as e:
        logger.error(f"Get user orders error: {str(e)}")
        return jsonify({'error': 'Failed to fetch orders'}), 500

# Payment Endpoints
@app.route('/api/payment/create-payment-intent', methods=['POST'])
def create_payment_intent():
    try:
        data = request.get_json()
        amount = int(data['amount'] * 100)  # Convert to cents
        
        # Create payment intent with Stripe
        payment_intent = stripe.PaymentIntent.create(
            amount=amount,
            currency='usd',
            metadata={'order_id': data.get('order_id', '')}
        )
        
        return jsonify({
            'client_secret': payment_intent.client_secret,
            'payment_intent_id': payment_intent.id
        }), 200
        
    except Exception as e:
        logger.error(f"Create payment intent error: {str(e)}")
        return jsonify({'error': 'Failed to create payment intent'}), 500

@app.route('/api/payment/confirm-payment', methods=['POST'])
def confirm_payment():
    try:
        data = request.get_json()
        
        # Update order status
        order = Order.query.get(data['order_id'])
        if order:
            order.status = 'paid'
            order.stripe_payment_intent_id = data['payment_intent_id']
            db.session.commit()
            
            # Send payment confirmation email
            user = User.query.get(order.user_id)
            payment_email_body = f"""
            <h2>Payment Confirmation</h2>
            <p>Hi {user.name},</p>
            <p>Your payment for order #{order.id} has been confirmed successfully.</p>
            <p><strong>Amount Paid:</strong> ${order.total_amount:.2f}</p>
            <p><strong>Payment ID:</strong> {data['payment_intent_id']}</p>
            <br>
            <p>Your order is now being processed. You'll receive shipping updates soon.</p>
            <br>
            <p>Best regards,<br>TechStore Team</p>
            """
            send_email(user.email, f'Payment Confirmation - Order #{order.id}', payment_email_body)
            
            # Send Slack notification
            send_slack_notification(f"💳 Payment confirmed: Order #{order.id} - ${order.total_amount:.2f}")
            
            return jsonify({
                'message': 'Payment confirmed successfully',
                'order_id': order.id
            }), 200
        else:
            return jsonify({'error': 'Order not found'}), 404
            
    except Exception as e:
        logger.error(f"Confirm payment error: {str(e)}")
        return jsonify({'error': 'Failed to confirm payment'}), 500

# Image Upload Endpoints
@app.route('/api/upload-image', methods=['POST'])
def upload_image():
    try:
        # Check if file is present
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        
        # Check if file is selected
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Check if file type is allowed
        if not allowed_file(file.filename):
            return jsonify({'error': 'File type not allowed. Use: png, jpg, jpeg, gif, webp'}), 400
        
        # Generate unique filename
        file_extension = file.filename.rsplit('.', 1)[1].lower()
        unique_filename = f"{uuid.uuid4().hex}.{file_extension}"
        
        # Save file
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        file.save(file_path)
        
        # Generate URL for the uploaded image
        image_url = f"/images/products/{unique_filename}"
        
        logger.info(f"Image uploaded successfully: {unique_filename}")
        
        return jsonify({
            'message': 'Image uploaded successfully',
            'filename': unique_filename,
            'url': image_url
        }), 201
        
    except Exception as e:
        logger.error(f"Image upload error: {str(e)}")
        return jsonify({'error': 'Failed to upload image'}), 500

@app.route('/api/images/<filename>')
def serve_image(filename):
    """Serve uploaded images"""
    try:
        return send_from_directory(app.config['UPLOAD_FOLDER'], filename)
    except Exception as e:
        logger.error(f"Error serving image {filename}: {str(e)}")
        return jsonify({'error': 'Image not found'}), 404

@app.route('/api/products/<int:product_id>/image', methods=['PUT'])
def update_product_image(product_id):
    try:
        product = Product.query.get_or_404(product_id)
        
        # Check if file is present
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        
        # Check if file is selected
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Check if file type is allowed
        if not allowed_file(file.filename):
            return jsonify({'error': 'File type not allowed. Use: png, jpg, jpeg, gif, webp'}), 400
        
        # Generate unique filename
        file_extension = file.filename.rsplit('.', 1)[1].lower()
        unique_filename = f"product_{product_id}_{uuid.uuid4().hex}.{file_extension}"
        
        # Save file
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        file.save(file_path)
        
        # Update product image URL
        image_url = f"/images/products/{unique_filename}"
        product.image_url = image_url
        db.session.commit()
        
        logger.info(f"Product {product_id} image updated: {unique_filename}")
        
        return jsonify({
            'message': 'Product image updated successfully',
            'image_url': image_url
        }), 200
        
    except Exception as e:
        logger.error(f"Update product image error: {str(e)}")
        return jsonify({'error': 'Failed to update product image'}), 500

# Initialize database with sample data
@app.route('/api/init-db', methods=['POST'])
def init_database():
    try:
        # Create tables
        db.create_all()
        
        # Add sample products if they don't exist
        if Product.query.count() == 0:
            sample_products = [
                {
                    'name': 'iPhone 15 Pro Max',
                    'description': 'Latest iPhone with advanced camera system and A17 Pro chip',
                    'price': 1199.00,
                    'category': 'Smartphones',
                    'image_url': 'https://via.placeholder.com/300x200/1976d2/ffffff?text=iPhone+15+Pro',
                    'stock_quantity': 50
                },
                {
                    'name': 'MacBook Pro 16" M3',
                    'description': 'Professional laptop with M3 chip for ultimate performance',
                    'price': 2499.00,
                    'category': 'Laptops',
                    'image_url': 'https://via.placeholder.com/300x200/4caf50/ffffff?text=MacBook+Pro',
                    'stock_quantity': 25
                },
                {
                    'name': 'Sony WH-1000XM5',
                    'description': 'Premium noise-cancelling wireless headphones',
                    'price': 399.00,
                    'category': 'Audio',
                    'image_url': 'https://via.placeholder.com/300x200/ff9800/ffffff?text=Headphones',
                    'stock_quantity': 100
                }
            ]
            
            for product_data in sample_products:
                product = Product(**product_data)
                db.session.add(product)
            
            db.session.commit()
            
            # Send Slack notification
            send_slack_notification("🚀 Database initialized with sample products")
        
        return jsonify({'message': 'Database initialized successfully'}), 200
        
    except Exception as e:
        logger.error(f"Database initialization error: {str(e)}")
        return jsonify({'error': 'Failed to initialize database'}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
