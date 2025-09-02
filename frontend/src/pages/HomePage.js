import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
  Rating,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  Star,
  TrendingUp,
  LocalShipping,
  Security,
  Support,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    // Fetch products from API
    const fetchProducts = async () => {
      try {
        const apiUrl = 'http://localhost:5000/api/products';
        console.log('🔍 Attempting to fetch from:', apiUrl);
        const response = await fetch(apiUrl);
        console.log('📡 Response status:', response.status);
                  if (response.ok) {
            const products = await response.json();
            console.log('📦 Products received:', products.length);
            console.log('🖼️ First product image:', products[0]?.image_url?.substring(0, 50));
            // Map API response to frontend format
          const mappedProducts = products.map(product => ({
            id: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.price * 1.2, // Add 20% markup for original price
            rating: 4.5 + Math.random() * 0.5, // Random rating between 4.5-5.0
            reviews: Math.floor(Math.random() * 1000) + 100, // Random reviews
            image: product.image_url, // Map image_url to image
            category: product.category,
            discount: Math.floor(Math.random() * 30) + 10, // Random discount 10-40%
            description: product.description,
            inStock: product.stock_quantity > 0
                      }));
            console.log('🎯 Mapped products:', mappedProducts.length);
            console.log('🖼️ First mapped image:', mappedProducts[0]?.image?.substring(0, 50));
            setFeaturedProducts(mappedProducts);
        } else {
          console.error('Failed to fetch products');
          // Fallback to hardcoded products if API fails
          setFeaturedProducts([
            {
              id: 1,
              name: 'Premium Wireless Headphones',
              price: 299.99,
              originalPrice: 399.99,
              rating: 4.8,
              reviews: 1247,
              image: 'https://picsum.photos/400/300?random=1',
              category: 'Electronics',
              discount: 25,
            },
            {
              id: 2,
              name: 'Smart Fitness Watch',
              price: 199.99,
              originalPrice: 249.99,
              rating: 4.6,
              reviews: 892,
              image: 'https://picsum.photos/400/300?random=2',
              category: 'Wearables',
              discount: 20,
            },
            {
              id: 3,
              name: 'Ultra HD Camera',
              price: 599.99,
              originalPrice: 799.99,
              rating: 4.9,
              reviews: 567,
              image: 'https://picsum.photos/400/300?random=3',
              category: 'Photography',
              discount: 25,
            },
            {
              id: 4,
              name: 'Gaming Laptop',
              price: 1299.99,
              originalPrice: 1599.99,
              rating: 4.7,
              reviews: 2341,
              image: 'https://picsum.photos/400/300?random=4',
              category: 'Computers',
              discount: 19,
            },
          ]);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback to hardcoded products
        setFeaturedProducts([
          {
            id: 1,
            name: 'Premium Wireless Headphones',
            price: 299.99,
            originalPrice: 399.99,
            rating: 4.8,
            reviews: 1247,
            image: 'https://picsum.photos/400/300?random=5',
            category: 'Electronics',
            discount: 25,
          },
          {
            id: 2,
            name: 'Smart Fitness Watch',
            price: 199.99,
            originalPrice: 249.99,
            rating: 4.6,
            reviews: 892,
            image: 'https://picsum.photos/400/300?random=6',
            category: 'Wearables',
            discount: 20,
          },
          {
            id: 3,
            name: 'Ultra HD Camera',
            price: 599.99,
            originalPrice: 799.99,
            rating: 4.9,
            reviews: 567,
            image: 'https://picsum.photos/400/300?random=7',
            category: 'Photography',
            discount: 25,
          },
          {
            id: 4,
            name: 'Gaming Laptop',
            price: 1299.99,
            originalPrice: 1599.99,
            rating: 4.7,
            reviews: 2341,
            image: 'https://picsum.photos/400/300?random=8',
            category: 'Computers',
            discount: 19,
          },
        ]);
      }
    };

    fetchProducts();
  }, []);

  const heroSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
  };

  const features = [
    {
      icon: <LocalShipping sx={{ fontSize: 40 }} />,
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50',
    },
    {
      icon: <Security sx={{ fontSize: 40 }} />,
      title: 'Secure Payment',
      description: '100% secure payment processing',
    },
    {
      icon: <Support sx={{ fontSize: 40 }} />,
      title: '24/7 Support',
      description: 'Round the clock customer support',
    },
    {
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
      title: 'Best Prices',
      description: 'Guaranteed best prices in the market',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ position: 'relative', mb: 6 }}>
        <Slider {...heroSettings}>
          <Box>
            <Paper
              sx={{
                position: 'relative',
                backgroundColor: 'grey.800',
                color: '#fff',
                mb: 4,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200)',
                height: isMobile ? 400 : 600,
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  right: 0,
                  left: 0,
                  backgroundColor: 'rgba(0,0,0,.3)',
                }}
              />
              <Box
                sx={{
                  position: 'relative',
                  p: { xs: 3, md: 6 },
                  pr: { md: 0 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  height: '100%',
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <Typography variant="h2" component="h1" gutterBottom>
                    Welcome to TechMart
                  </Typography>
                  <Typography variant="h5" paragraph>
                    Discover the latest in technology with our premium selection of electronics,
                    gadgets, and innovative products.
                  </Typography>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<ShoppingCart />}
                    sx={{ mt: 2 }}
                  >
                    Shop Now
                  </Button>
                </motion.div>
              </Box>
            </Paper>
          </Box>
        </Slider>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ mb: 6 }}>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    p: 3,
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      transition: 'transform 0.3s ease-in-out',
                    },
                  }}
                >
                  <Box sx={{ color: 'primary.main', mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" component="h3" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured Products */}
      <Container maxWidth="lg" sx={{ mb: 6 }}>
        <Typography variant="h3" component="h2" gutterBottom align="center">
          Featured Products
        </Typography>
        <Typography variant="h6" color="text.secondary" align="center" sx={{ mb: 4 }}>
          Discover our most popular and trending products
        </Typography>
        
        <Grid container spacing={4}>
          {featuredProducts.map((product, index) => (
            <Grid item xs={12} sm={6} md={3} key={product.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      transition: 'transform 0.3s ease-in-out',
                    },
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={product.image}
                      alt={product.name}
                    />
                    {product.discount && (
                      <Chip
                        label={`${product.discount}% OFF`}
                        color="error"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 8,
                          left: 8,
                        }}
                      />
                    )}
                  </Box>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      {product.category}
                    </Typography>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {product.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Rating value={product.rating} precision={0.1} size="small" readOnly />
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        ({product.reviews})
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h6" color="primary" fontWeight="bold">
                        ${product.price}
                      </Typography>
                      {product.originalPrice > product.price && (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ textDecoration: 'line-through' }}
                        >
                          ${product.originalPrice}
                        </Typography>
                      )}
                    </Box>
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<ShoppingCart />}
                      fullWidth
                    >
                      Add to Cart
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<Favorite />}
                    >
                      Wishlist
                    </Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Call to Action */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 8,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" component="h2" gutterBottom>
            Ready to Start Shopping?
          </Typography>
          <Typography variant="h6" paragraph>
            Join thousands of satisfied customers and discover amazing deals
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: 'white',
              color: 'primary.main',
              '&:hover': {
                bgcolor: 'grey.100',
              },
            }}
          >
            Explore All Products
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
