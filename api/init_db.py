#!/usr/bin/env python3
"""
Database initialization script for E-commerce Platform
Creates tables and adds sample data for testing
"""

import os
import sys
from datetime import datetime

# Add the current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import app, db, User, Product, Order, OrderItem

def init_database():
    """Initialize database with tables and sample data"""
    with app.app_context():
        print("🗄️ Creating database tables...")
        
        # Create all tables
        db.create_all()
        print("✅ Database tables created successfully!")
        
        # Check if sample data already exists
        if Product.query.first():
            print("ℹ️ Sample data already exists, skipping...")
            return
        
        print("📦 Adding sample products...")
        
        # Sample products
        sample_products = [
            {
                'name': 'iPhone 15 Pro',
                'description': 'Latest iPhone with A17 Pro chip, titanium design, and advanced camera system',
                'price': 999.99,
                'category': 'Smartphones',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMTk3NmQyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5pUGhvbmUgMTUgUHJvPC90ZXh0Pjwvc3ZnPg==',
                'stock_quantity': 50
            },
            {
                'name': 'MacBook Air M2',
                'description': 'Ultra-thin laptop with M2 chip, all-day battery life, and stunning Retina display',
                'price': 1199.99,
                'category': 'Laptops',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNGNhZjUwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5NYWNCb29rIEFpciBNMjwvdGV4dD48L3N2Zz4=',
                'stock_quantity': 30
            },
            {
                'name': 'Samsung Galaxy S24',
                'description': 'Android flagship with AI features, 200MP camera, and 5000mAh battery',
                'price': 899.99,
                'category': 'Smartphones',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjOWMyN2IwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5HYWxheHkgUzI0PC90ZXh0Pjwvc3ZnPg==',
                'stock_quantity': 40
            },
            {
                'name': 'Dell XPS 13',
                'description': 'Premium Windows laptop with InfinityEdge display and Intel Core i7',
                'price': 1299.99,
                'category': 'Laptops',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMjE5NmYzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5EZWxsIFhQUyAxMzwvdGV4dD48L3N2Zz4=',
                'stock_quantity': 25
            },
            {
                'name': 'AirPods Pro',
                'description': 'Wireless earbuds with active noise cancellation and spatial audio',
                'price': 249.99,
                'category': 'Audio',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMDAwMDAwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5BaXJQb2RzIFBybzwvdGV4dD48L3N2Zz4=',
                'stock_quantity': 100
            },
            {
                'name': 'iPad Air',
                'description': 'Powerful tablet with M1 chip, 10.9-inch Liquid Retina display',
                'price': 599.99,
                'category': 'Tablets',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMjE5NmYzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5pUGFkIEFpcjwvdGV4dD48L3N2Zz4=',
                'stock_quantity': 35
            },
            {
                'name': 'Sony WH-1000XM5',
                'description': 'Premium noise-canceling headphones with 30-hour battery life',
                'price': 399.99,
                'category': 'Audio',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNjA3ZDhiIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Tb255IFdIMTAwMFhNNTwvdGV4dD48L3N2Zz4=',
                'stock_quantity': 60
            },
            {
                'name': 'Apple Watch Series 9',
                'description': 'Smartwatch with health monitoring, GPS, and cellular connectivity',
                'price': 399.99,
                'category': 'Wearables',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMDAwMDAwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5BcHBsZSBXYXRjaCA5PC90ZXh0Pjwvc3ZnPg==',
                'stock_quantity': 45
            },
            {
                'name': 'DJI Mini 3 Pro',
                'description': 'Ultralight drone with 4K camera and 34-minute flight time',
                'price': 759.99,
                'category': 'Drones',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNjA3ZDhiIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ESkkgTWluaSAzIFBybzwvdGV4dD48L3N2Zz4=',
                'stock_quantity': 20
            },
            {
                'name': 'Nintendo Switch OLED',
                'description': 'Gaming console with 7-inch OLED screen and enhanced audio',
                'price': 349.99,
                'category': 'Gaming',
                'image_url': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTYwMDEyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5OaW50ZW5kbyBTd2l0Y2g8L3RleHQ+PC9zdmc+',
                'stock_quantity': 55
            }
        ]
        
        # Add products to database
        for product_data in sample_products:
            product = Product(**product_data)
            db.session.add(product)
        
        print("👤 Adding sample user...")
        
        # Sample user
        sample_user = User(
            email='demo@techstore.com',
            name='Demo User',
            password_hash='demo123'  # In production, this would be hashed
        )
        db.session.add(sample_user)
        
        # Commit all changes
        db.session.commit()
        
        print("✅ Sample data added successfully!")
        print(f"📊 Added {len(sample_products)} products and 1 user")
        
        # Display sample data
        print("\n📋 Sample Products:")
        products = Product.query.all()
        for product in products:
            print(f"  - {product.name}: ${product.price} ({product.stock_quantity} in stock)")
        
        print("\n👤 Sample User:")
        user = User.query.first()
        print(f"  - Email: {user.email}")
        print(f"  - Name: {user.name}")

if __name__ == "__main__":
    try:
        init_database()
        print("\n🎉 Database initialization completed successfully!")
    except Exception as e:
        print(f"❌ Error initializing database: {str(e)}")
        sys.exit(1)
