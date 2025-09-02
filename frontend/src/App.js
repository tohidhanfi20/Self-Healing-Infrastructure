import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { 
  CssBaseline, 
  Box, 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  Badge,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  InputAdornment,
  Rating,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Tabs,
  Tab,
  Breadcrumbs,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography as MuiTypography
} from '@mui/material';
import {
  ShoppingCart,
  Person,
  Search,
  Favorite,
  Menu,
  Close,
  Add,
  Remove,
  Delete,
  ShoppingBag,
  Payment,
  LocalShipping,
  CheckCircle,
  AccountCircle,
  Email,
  Phone,
  LocationOn,
  Facebook,
  Twitter,
  Instagram,
  YouTube,
  Chat,
  ExitToApp,
  Receipt,
  CreditCard,
  Lock,
  Visibility,
  VisibilityOff,
  Home,
  Category,
  History,
  Settings,
  Help,
  Star,
  StarBorder,
  ExpandMore,
  Support,
  Security,
  Privacy,
  NavigateNext,
  NavigateBefore,
  Terms,
  LocalShipping as Shipping,
  Assignment as Returns,
  QuestionAnswer as FAQ,
  ContactSupport as Contact,
  Info as About,
  Article as Blog,
  Work as Careers,
  Login,
  Logout,
  PersonAdd as Register,
  VpnKey as Password,
  Notifications,
  Favorite as Wishlist,
  Compare,
  Share,
  Print,
  Download,
  Upload,
  Edit,
  Save,
  Cancel,
  Refresh,
  FilterList,
  Sort,
     ViewList,
   ViewModule,
   GridView,
   List as ListIcon,
   Google
 } from '@mui/icons-material';

// Theme
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
    success: { main: '#4caf50' },
    warning: { main: '#ff9800' },
    error: { main: '#f44336' },
    background: { default: '#f8f9fa' },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '3.5rem', fontWeight: 700 },
    h2: { fontSize: '3rem', fontWeight: 600 },
    h3: { fontSize: '2.5rem', fontWeight: 600 },
    h4: { fontSize: '2rem', fontWeight: 600 },
    h5: { fontSize: '1.5rem', fontWeight: 600 },
    h6: { fontSize: '1.25rem', fontWeight: 600 },
    body1: { fontSize: '1.1rem' },
    body2: { fontSize: '1rem' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '1.1rem',
          padding: '10px 20px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '24px',
          paddingRight: '24px',
        },
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
});

// Mock Data
const products = [
  // Smartphones
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    price: 1199,
    originalPrice: 1299,
    image: '/images/products/smartphones/iPhone15ProMaxwhite.jpeg',
    category: 'Smartphones',
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    description: 'Latest iPhone with advanced camera system and A17 Pro chip',
    features: ['A17 Pro Chip', '48MP Camera', '5G', 'Face ID', 'MagSafe'],
    colors: [
      { name: 'White', image: '/images/products/smartphones/iPhone15ProMaxwhite.jpeg' },
      { name: 'Grey', image: '/images/products/smartphones/iPhone15ProMaxgrey.jpeg' }
    ],
    storage: ['128GB', '256GB', '512GB', '1TB']
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    price: 1299,
    originalPrice: 1399,
    image: '/images/products/smartphones/SamsungGalaxyS24Ultrapurple.jpeg',
    category: 'Smartphones',
    rating: 4.6,
    reviews: 987,
    inStock: true,
    description: 'Android flagship with S Pen and advanced AI features',
    features: ['S Pen', '200MP Camera', '5G', 'AI Features', 'Wireless Charging'],
    colors: [
      { name: 'Purple', image: '/images/products/smartphones/SamsungGalaxyS24Ultrapurple.jpeg' },
      { name: 'Grey', image: '/images/products/smartphones/SamsungGalaxyS24Ultragrey.jpeg' }
    ],
    storage: ['256GB', '512GB', '1TB']
  },
  {
    id: 3,
    name: 'Google Pixel 8 Pro',
    price: 999,
    originalPrice: 1099,
    image: '/images/products/smartphones/GooglePixel8Problack.jpeg',
    category: 'Smartphones',
    rating: 4.7,
    reviews: 756,
    inStock: true,
    description: 'AI-powered smartphone with exceptional camera capabilities',
    features: ['Google Tensor G3', '50MP Camera', '5G', 'Face Unlock', 'Wireless Charging'],
    colors: [
      { name: 'Black', image: '/images/products/smartphones/GooglePixel8Problack.jpeg' },
      { name: 'Sky Blue', image: '/images/products/smartphones/GooglePixel8Proskyblue.jpeg' }
    ],
    storage: ['128GB', '256GB', '512GB']
  },
  {
    id: 4,
    name: 'OnePlus 12',
    price: 799,
    originalPrice: 899,
    image: '/images/products/smartphones/OnePlus12black.jpeg',
    category: 'Smartphones',
    rating: 4.5,
    reviews: 634,
    inStock: true,
    description: 'Fast and smooth performance with Hasselblad camera system',
    features: ['Snapdragon 8 Gen 3', '50MP Camera', '5G', 'Fast Charging', 'OxygenOS'],
    colors: [
      { name: 'Black', image: '/images/products/smartphones/OnePlus12black.jpeg' },
      { name: 'Green', image: '/images/products/smartphones/OnePlus12green.jpeg' }
    ],
    storage: ['256GB', '512GB']
  },
  
  // Laptops
  {
    id: 5,
    name: 'MacBook Pro 16" M3',
    price: 2499,
    originalPrice: 2699,
    image: '/images/products/laptops/MacBookPro16M3silver.jpg',
    category: 'Laptops',
    rating: 4.9,
    reviews: 892,
    inStock: true,
    description: 'Professional laptop with M3 chip for ultimate performance',
    features: ['M3 Chip', '16GB RAM', '512GB SSD', 'Retina Display', 'Touch Bar'],
    colors: [
      { name: 'Silver', image: '/images/products/laptops/MacBookPro16M3silver.jpg' },
      { name: 'Black', image: '/images/products/laptops/MacBookPro16M3Black.jpg' }
    ],
    storage: ['512GB', '1TB', '2TB', '4TB']
  },
  {
    id: 6,
    name: 'Dell XPS 15',
    price: 1899,
    originalPrice: 2099,
    image: '/images/products/laptops/DellXPS15slider1.avif',
    category: 'Laptops',
    rating: 4.7,
    reviews: 567,
    inStock: true,
    description: 'Premium Windows laptop with stunning display and performance',
    features: ['Intel i7-13700H', '16GB RAM', '512GB SSD', '4K OLED Display', 'RTX 4050'],
    colors: [
      { name: 'Platinum Silver', image: '/images/products/laptops/DellXPS15slider1.avif' },
      { name: 'Frost White', image: '/images/products/laptops/DellXPS15slider2.avif' }
    ],
    sliderImages: [
      '/images/products/laptops/DellXPS15slider1.avif',
      '/images/products/laptops/DellXPS15slider2.avif',
      '/images/products/laptops/DellXPS15slider3.avif',
      '/images/products/laptops/DellXPS15slider4.avif',
      '/images/products/laptops/DellXPS15slider5.avif'
    ],
    storage: ['512GB', '1TB', '2TB']
  },
  {
    id: 7,
    name: 'Lenovo ThinkPad X1 Carbon',
    price: 1599,
    originalPrice: 1799,
    image: 'https://via.placeholder.com/300x200/ff9800/ffffff?text=ThinkPad+X1',
    category: 'Laptops',
    rating: 4.6,
    reviews: 423,
    inStock: true,
    description: 'Business laptop with exceptional build quality and security',
    features: ['Intel i7-1355U', '16GB RAM', '512GB SSD', '14" 2.8K Display', 'Fingerprint Reader'],
    colors: ['Black'],
    storage: ['512GB', '1TB']
  },
  {
    id: 8,
    name: 'ASUS ROG Strix G16',
    price: 1299,
    originalPrice: 1499,
    image: 'https://via.placeholder.com/300x200/9c27b0/ffffff?text=ROG+Strix+G16',
    category: 'Laptops',
    rating: 4.4,
    reviews: 298,
    inStock: true,
    description: 'Gaming laptop with powerful graphics and high refresh rate',
    features: ['Intel i7-13650H', '16GB RAM', '512GB SSD', 'RTX 4060', '165Hz Display'],
    colors: ['Eclipse Gray'],
    storage: ['512GB', '1TB']
  },
  
  // Audio
  {
    id: 9,
    name: 'Sony WH-1000XM5',
    price: 399,
    originalPrice: 449,
    image: 'https://via.placeholder.com/300x200/ff9800/ffffff?text=Headphones',
    category: 'Audio',
    rating: 4.7,
    reviews: 2156,
    inStock: true,
    description: 'Premium noise-cancelling wireless headphones',
    features: ['Noise Cancelling', '30hr Battery', 'Quick Charge', 'Touch Controls', 'LDAC'],
    colors: ['Black', 'Silver', 'Blue'],
    storage: ['N/A']
  },
  {
    id: 10,
    name: 'Apple AirPods Pro 2',
    price: 249,
    originalPrice: 279,
    image: 'https://via.placeholder.com/300x200/000000/ffffff?text=AirPods+Pro',
    category: 'Audio',
    rating: 4.8,
    reviews: 1892,
    inStock: true,
    description: 'Wireless earbuds with active noise cancellation',
    features: ['Active Noise Cancellation', 'Spatial Audio', 'Sweat Resistant', 'MagSafe Charging'],
    colors: ['White'],
    storage: ['N/A']
  },
  {
    id: 11,
    name: 'Bose QuietComfort 45',
    price: 329,
    originalPrice: 379,
    image: 'https://via.placeholder.com/300x200/607d8b/ffffff?text=Bose+QC45',
    category: 'Audio',
    rating: 4.6,
    reviews: 945,
    inStock: true,
    description: 'Comfortable headphones with world-class noise cancellation',
    features: ['Acoustic Noise Cancelling', '24hr Battery', 'TriPort Technology', 'Built-in Microphone'],
    colors: ['Black', 'White', 'Blue'],
    storage: ['N/A']
  },
  {
    id: 12,
    name: 'JBL Flip 6',
    price: 89,
    originalPrice: 119,
    image: 'https://via.placeholder.com/300x200/ff5722/ffffff?text=JBL+Flip+6',
    category: 'Audio',
    rating: 4.3,
    reviews: 678,
    inStock: true,
    description: 'Portable Bluetooth speaker with powerful sound',
    features: ['Waterproof', '12hr Battery', 'PartyBoost', 'USB-C Charging'],
    colors: ['Black', 'Blue', 'Red', 'Green'],
    storage: ['N/A']
  },
  
  // Tablets
  {
    id: 13,
    name: 'iPad Pro 12.9" M2',
    price: 1099,
    originalPrice: 1199,
    image: 'https://via.placeholder.com/300x200/2196f3/ffffff?text=iPad+Pro',
    category: 'Tablets',
    rating: 4.8,
    reviews: 743,
    inStock: true,
    description: 'Professional tablet with M2 chip and Liquid Retina display',
    features: ['M2 Chip', '12.9" Display', 'Apple Pencil', '5G', 'Face ID'],
    colors: ['Space Gray', 'Silver'],
    storage: ['128GB', '256GB', '512GB', '1TB', '2TB']
  },
  {
    id: 14,
    name: 'Samsung Galaxy Tab S9 Ultra',
    price: 999,
    originalPrice: 1099,
    image: 'https://via.placeholder.com/300x200/9c27b0/ffffff?text=Galaxy+Tab+S9',
    category: 'Tablets',
    rating: 4.7,
    reviews: 456,
    inStock: true,
    description: 'Large Android tablet with S Pen and AMOLED display',
    features: ['Snapdragon 8 Gen 2', '14.6" AMOLED', 'S Pen', '5G', 'Fingerprint Scanner'],
    colors: ['Graphite', 'Beige'],
    storage: ['128GB', '256GB', '512GB']
  },
  {
    id: 15,
    name: 'Microsoft Surface Pro 9',
    price: 1199,
    originalPrice: 1299,
    image: 'https://via.placeholder.com/300x200/00a4ef/ffffff?text=Surface+Pro+9',
    category: 'Tablets',
    rating: 4.5,
    reviews: 389,
    inStock: true,
    description: '2-in-1 tablet that works like a laptop',
    features: ['Intel i5-1235U', '8GB RAM', '256GB SSD', '13" PixelSense', 'Surface Pen'],
    colors: ['Platinum', 'Sage', 'Forest'],
    storage: ['128GB', '256GB', '512GB', '1TB']
  },
  
  // Smart Home
  {
    id: 16,
    name: 'Amazon Echo Dot 5th Gen',
    price: 49,
    originalPrice: 69,
    image: 'https://via.placeholder.com/300x200/ff9900/ffffff?text=Echo+Dot',
    category: 'Smart Home',
    rating: 4.4,
    reviews: 2156,
    inStock: true,
    description: 'Smart speaker with Alexa voice assistant',
    features: ['Alexa Voice Assistant', 'Bluetooth Speaker', 'Smart Home Hub', 'LED Display'],
    colors: ['Charcoal', 'Glacier White', 'Deep Sea Blue'],
    storage: ['N/A']
  },
  {
    id: 17,
    name: 'Google Nest Hub 2nd Gen',
    price: 99,
    originalPrice: 129,
    image: 'https://via.placeholder.com/300x200/4285f4/ffffff?text=Nest+Hub',
    category: 'Smart Home',
    rating: 4.3,
    reviews: 892,
    inStock: true,
    description: 'Smart display with Google Assistant',
    features: ['Google Assistant', '7" Display', 'Sleep Sensing', 'Smart Home Control'],
    colors: ['Chalk', 'Charcoal', 'Sand'],
    storage: ['N/A']
  },
  {
    id: 18,
    name: 'Philips Hue Starter Kit',
    price: 199,
    originalPrice: 249,
    image: 'https://via.placeholder.com/300x200/ff6b35/ffffff?text=Philips+Hue',
    category: 'Smart Home',
    rating: 4.6,
    reviews: 567,
    inStock: true,
    description: 'Smart lighting system with color-changing bulbs',
    features: ['3 Color Bulbs', 'Bridge Hub', 'App Control', 'Voice Assistant Compatible'],
    colors: ['White', 'Color'],
    storage: ['N/A']
  },
  
  // Gaming
  {
    id: 19,
    name: 'PlayStation 5',
    price: 499,
    originalPrice: 599,
    image: 'https://via.placeholder.com/300x200/003791/ffffff?text=PlayStation+5',
    category: 'Gaming',
    rating: 4.8,
    reviews: 3421,
    inStock: true,
    description: 'Next-generation gaming console with lightning-fast loading',
    features: ['4K Gaming', 'Ray Tracing', '3D Audio', 'DualSense Controller', '825GB SSD'],
    colors: ['White'],
    storage: ['825GB']
  },
  {
    id: 20,
    name: 'Xbox Series X',
    price: 499,
    originalPrice: 599,
    image: 'https://via.placeholder.com/300x200/107c10/ffffff?text=Xbox+Series+X',
    category: 'Gaming',
    rating: 4.7,
    reviews: 2891,
    inStock: true,
    description: 'Most powerful Xbox ever with 4K gaming',
    features: ['4K Gaming', 'Ray Tracing', 'Quick Resume', 'Game Pass', '1TB SSD'],
    colors: ['Black'],
    storage: ['1TB']
  },
  {
    id: 21,
    name: 'Nintendo Switch OLED',
    price: 349,
    originalPrice: 399,
    image: 'https://via.placeholder.com/300x200/e60012/ffffff?text=Nintendo+Switch',
    category: 'Gaming',
    rating: 4.6,
    reviews: 1567,
    inStock: true,
    description: 'Handheld gaming console with vibrant OLED screen',
    features: ['7" OLED Screen', '64GB Storage', 'Joy-Con Controllers', 'Dock Included'],
    colors: ['White', 'Neon Blue/Red'],
    storage: ['64GB']
  },
  
  // Cameras
  {
    id: 22,
    name: 'Canon EOS R6 Mark II',
    price: 2499,
    originalPrice: 2799,
    image: 'https://via.placeholder.com/300x200/000000/ffffff?text=Canon+EOS+R6',
    category: 'Cameras',
    rating: 4.8,
    reviews: 456,
    inStock: true,
    description: 'Full-frame mirrorless camera for professional photography',
    features: ['24.2MP Full-Frame', '4K Video', 'Dual Card Slots', 'IBIS', 'Weather Sealed'],
    colors: ['Black'],
    storage: ['N/A']
  },
  {
    id: 23,
    name: 'Sony A7 IV',
    price: 2499,
    originalPrice: 2699,
    image: 'https://via.placeholder.com/300x200/000000/ffffff?text=Sony+A7+IV',
    category: 'Cameras',
    rating: 4.7,
    reviews: 389,
    inStock: true,
    description: 'Versatile full-frame camera for photo and video',
    features: ['33MP Full-Frame', '4K 60p Video', 'Real-time Eye AF', '5-Axis IBIS'],
    colors: ['Black'],
    storage: ['N/A']
  },
  {
    id: 24,
    name: 'GoPro Hero 11 Black',
    price: 399,
    originalPrice: 499,
    image: 'https://via.placeholder.com/300x200/000000/ffffff?text=GoPro+Hero+11',
    category: 'Cameras',
    rating: 4.5,
    reviews: 678,
    inStock: true,
    description: 'Action camera with 5.3K video and HyperSmooth 5.0',
    features: ['5.3K Video', '27MP Photos', 'HyperSmooth 5.0', 'Waterproof', 'Voice Control'],
    colors: ['Black'],
    storage: ['N/A']
  },
  
  // Drones
  {
    id: 25,
    name: 'DJI Mini 3 Pro',
    price: 759,
    originalPrice: 899,
    image: 'https://via.placeholder.com/300x200/607d8b/ffffff?text=DJI+Mini+3+Pro',
    category: 'Drones',
    rating: 4.5,
    reviews: 432,
    inStock: true,
    description: 'Compact drone with 4K camera and obstacle avoidance',
    features: ['4K Camera', 'Obstacle Avoidance', '34min Flight', 'GPS', 'Return to Home'],
    colors: ['Gray', 'White'],
    storage: ['N/A']
  },
  {
    id: 26,
    name: 'DJI Air 2S',
    price: 999,
    originalPrice: 1199,
    image: 'https://via.placeholder.com/300x200/607d8b/ffffff?text=DJI+Air+2S',
    category: 'Drones',
    rating: 4.6,
    reviews: 298,
    inStock: true,
    description: 'Advanced drone with 1-inch sensor and 5.4K video',
    features: ['1-inch Sensor', '5.4K Video', 'MasterShots', '31min Flight', 'O3 Transmission'],
    colors: ['Gray'],
    storage: ['N/A']
  },
  
  // Wearables
  {
    id: 27,
    name: 'Apple Watch Series 9',
    price: 399,
    originalPrice: 449,
    image: '/images/products/wearables/AppleWatch9slider1.jpg',
    category: 'Wearables',
    rating: 4.8,
    reviews: 1892,
    inStock: true,
    description: 'Advanced smartwatch with health monitoring features',
    features: ['S9 Chip', 'Heart Rate Monitor', 'ECG', 'GPS', 'Water Resistant', 'Always-On Display'],
    sliderImages: [
      '/images/products/wearables/AppleWatch9slider1.jpg',
      '/images/products/wearables/AppleWatch9slider2.jpg',
      '/images/products/wearables/AppleWatch9slider3.jpg',
      '/images/products/wearables/AppleWatch9slider4.jpg'
    ],
    storage: ['32GB']
  },
  {
    id: 28,
    name: 'Samsung Galaxy Watch 6',
    price: 349,
    originalPrice: 399,
    image: '/images/products/wearables/SamsungWatch6slider1.jpg',
    category: 'Wearables',
    rating: 4.6,
    reviews: 945,
    inStock: true,
    description: 'Android smartwatch with advanced health tracking',
    features: ['Wear OS', 'Heart Rate Monitor', 'Blood Pressure', 'GPS', '5ATM Water Resistant', 'Rotating Bezel'],
    sliderImages: [
      '/images/products/wearables/SamsungWatch6slider1.jpg',
      '/images/products/wearables/SamsungWatch6slider2.jpg',
      '/images/products/wearables/SamsungWatch6slider3.jpg',
      '/images/products/wearables/SamsungWatch6slider4.jpg'
    ],
    storage: ['16GB']
  },
  {
    id: 29,
    name: 'Fitbit Sense 2',
    price: 299,
    originalPrice: 349,
    image: 'https://via.placeholder.com/300x200/00b0b9/ffffff?text=Fitbit+Sense+2',
    category: 'Wearables',
    rating: 4.4,
    reviews: 567,
    inStock: true,
    description: 'Advanced health smartwatch with stress management',
    features: ['Stress Management', 'Heart Rate Monitor', 'ECG', 'GPS', '6+ Day Battery'],
    colors: ['Shadow Gray', 'White'],
    storage: ['N/A']
  },
  
  // Accessories
  {
    id: 30,
    name: 'Apple AirTag 4-Pack',
    price: 99,
    originalPrice: 119,
    image: 'https://via.placeholder.com/300x200/000000/ffffff?text=AirTag+4-Pack',
    category: 'Accessories',
    rating: 4.3,
    reviews: 1234,
    inStock: true,
    description: 'Track your belongings with precision finding',
    features: ['Precision Finding', 'U1 Chip', 'Replaceable Battery', 'Water Resistant'],
    colors: ['White'],
    storage: ['N/A']
  },
  {
    id: 31,
    name: 'Anker PowerCore 20000',
    price: 49,
    originalPrice: 69,
    image: 'https://via.placeholder.com/300x200/ff5722/ffffff?text=Anker+PowerCore',
    category: 'Accessories',
    rating: 4.5,
    reviews: 2156,
    inStock: true,
    description: 'High-capacity portable charger for all devices',
    features: ['20000mAh Capacity', 'USB-C PD', '3 Outputs', 'Fast Charging', 'Compact Design'],
    colors: ['Black', 'Blue'],
    storage: ['N/A']
  },
  {
    id: 32,
    name: 'Logitech MX Master 3S',
    price: 99,
    originalPrice: 129,
    image: 'https://via.placeholder.com/300x200/00a4ef/ffffff?text=MX+Master+3S',
    category: 'Accessories',
    rating: 4.7,
    reviews: 892,
    inStock: true,
    description: 'Premium wireless mouse with precision scrolling',
    features: ['8000 DPI Sensor', 'Silent Clicks', 'MagSpeed Scrolling', 'Multi-Device', '70-Day Battery'],
    colors: ['Graphite', 'Pale Gray'],
    storage: ['N/A']
  }
];

const categories = [
  { name: 'All Products', count: products.length },
  { name: 'Smartphones', count: products.filter(p => p.category === 'Smartphones').length },
  { name: 'Laptops', count: products.filter(p => p.category === 'Laptops').length },
  { name: 'Audio', count: products.filter(p => p.category === 'Audio').length },
  { name: 'Tablets', count: products.filter(p => p.category === 'Tablets').length },
  { name: 'Smart Home', count: products.filter(p => p.category === 'Smart Home').length },
  { name: 'Gaming', count: products.filter(p => p.category === 'Gaming').length },
  { name: 'Cameras', count: products.filter(p => p.category === 'Cameras').length },
  { name: 'Drones', count: products.filter(p => p.category === 'Drones').length },
  { name: 'Wearables', count: products.filter(p => p.category === 'Wearables').length },
  { name: 'Accessories', count: products.filter(p => p.category === 'Accessories').length }
];

// Header Component
const Header = ({ cartCount, onMenuClick, onSearch, onCartClick, onProfileClick, isLoggedIn, currentPage, onNavigate, user }) => (
  <AppBar position="sticky" elevation={2}>
    <Toolbar sx={{ minHeight: '70px' }}>
      <IconButton
        edge="start"
        color="inherit"
        onClick={onMenuClick}
        sx={{ mr: 2, display: { sm: 'none' } }}
      >
        <Menu />
      </IconButton>
      
      {/* Logo/Home Button */}
      <Typography 
        variant="h5" 
        component="div" 
        sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          alignItems: 'center',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem' }
        }}
        onClick={() => onNavigate('home')}
      >
        🛍️ TechStore
      </Typography>
      
             {/* Navigation Menu for Desktop */}
       <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, mr: 3 }}>
         <Button 
           color="inherit" 
           onClick={() => onNavigate('home')}
           sx={{ 
             backgroundColor: currentPage === 'home' ? 'rgba(255,255,255,0.1)' : 'transparent',
             '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
           }}
         >
           Home
         </Button>
         <Button 
           color="inherit" 
           onClick={() => onNavigate('about')}
           sx={{ 
             backgroundColor: currentPage === 'about' ? 'rgba(255,255,255,0.1)' : 'transparent',
             '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
           }}
         >
           About
         </Button>
         <Button 
           color="inherit" 
           onClick={() => onNavigate('contact')}
           sx={{ 
             backgroundColor: currentPage === 'contact' ? 'rgba(255,255,255,0.1)' : 'transparent',
             '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
           }}
         >
           Contact
         </Button>
         <Button 
           color="inherit" 
           onClick={() => onNavigate('blog')}
           sx={{ 
             backgroundColor: currentPage === 'blog' ? 'rgba(255,255,255,0.1)' : 'transparent',
             '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
           }}
         >
           Blog
         </Button>
         {isLoggedIn && (
           <Button 
             color="inherit" 
             onClick={() => onNavigate('dashboard')}
             sx={{ 
               backgroundColor: currentPage === 'dashboard' ? 'rgba(255,255,255,0.1)' : 'transparent',
               '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
             }}
           >
             Profile
           </Button>
         )}

       </Box>
      
      {/* Search Bar */}
      <TextField
        placeholder="Search products..."
        variant="outlined"
        size="small"
        sx={{ 
          width: { xs: '150px', sm: '250px', md: '350px' },
          mr: 2,
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255,255,255,0.95)',
            borderRadius: 2,
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,1)'
            }
          }
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
        onChange={(e) => onSearch(e.target.value)}
      />
      
                    {/* User Actions */}
       <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1, alignItems: 'center' }}>
         <IconButton color="inherit" title="Wishlist" size="large">
           <Favorite />
         </IconButton>
         <IconButton 
           color="inherit" 
           onClick={onProfileClick} 
           title={isLoggedIn ? "Profile" : "Login"} 
           size="large"
           sx={{
             backgroundColor: currentPage === 'dashboard' ? 'rgba(255,255,255,0.1)' : 'transparent',
             '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
           }}
         >
           <AccountCircle />
         </IconButton>
       </Box>
      <IconButton color="inherit" sx={{ ml: 1 }} onClick={onCartClick} title="Shopping Cart" size="large">
        <Badge badgeContent={cartCount} color="secondary">
          <ShoppingCart />
        </Badge>
      </IconButton>
    </Toolbar>
  </AppBar>
);

// Product Card Component
const ProductCard = ({ product, onAddToCart, onViewDetails }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);
  const [imageError, setImageError] = useState(false);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  // Handle color selection
  const handleColorChange = (colorIndex) => {
    setSelectedColor(colorIndex);
    setImageError(false); // Reset error when changing color
  };

  // Get current image based on selected color
  const getCurrentImage = () => {
    if (product.colors && product.colors.length > 0 && Array.isArray(product.colors)) {
      return product.colors[selectedColor]?.image || product.image;
    }
    return product.image;
  };

  return (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      position: 'relative',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
      }
    }}>
      {discount > 0 && (
        <Chip
          label={`-${discount}%`}
          color="error"
          size="small"
          sx={{ position: 'absolute', top: 10, right: 10, zIndex: 1 }}
        />
      )}
      {/* Enhanced image handling with fallback */}
      <Box sx={{ position: 'relative', height: 250, overflow: 'hidden' }}>
        {!imageError ? (
          <img
            src={getCurrentImage()}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              cursor: 'pointer',
              transition: 'transform 0.3s ease',
              backgroundColor: '#f8f9fa'
            }}
            onClick={() => onViewDetails(product)}
            onError={(e) => {
              console.log('Image failed to load:', e.target.src);
              setImageError(true);
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
            }}
          />
        ) : (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#f5f5f5',
              cursor: 'pointer'
            }}
            onClick={() => onViewDetails(product)}
          >
            <Typography variant="body2" color="text.secondary">
              Image not available
            </Typography>
          </Box>
        )}
      </Box>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography gutterBottom variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {product.name}
          </Typography>
          <IconButton 
            size="small" 
            onClick={() => setIsFavorite(!isFavorite)}
            color={isFavorite ? 'error' : 'default'}
          >
            <Favorite fontSize="small" />
          </IconButton>
        </Box>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>
          {product.description}
        </Typography>
        
        {/* Color Selection */}
        {product.colors && product.colors.length > 0 && Array.isArray(product.colors) && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Color: {product.colors[selectedColor]?.name || 'Default'}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {product.colors.map((color, index) => (
                <Box
                  key={index}
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    border: selectedColor === index ? '3px solid #1976d2' : '2px solid #ddd',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: '#1976d2',
                      transform: 'scale(1.1)',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                    }
                  }}
                  onClick={() => handleColorChange(index)}
                  title={color.name}
                >
                  <img
                    src={color.image}
                    alt={color.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      console.log('Color image failed to load:', e.target.src);
                      e.target.style.display = 'none';
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Box>
        )}
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Rating value={product.rating} precision={0.1} size="small" readOnly />
          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            ({product.reviews})
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h5" color="primary" fontWeight="bold">
              ${product.price}
            </Typography>
            {discount > 0 && (
              <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                ${product.originalPrice}
              </Typography>
            )}
          </Box>
          <Chip
            label={product.inStock ? 'In Stock' : 'Out of Stock'}
            color={product.inStock ? 'success' : 'error'}
            size="small"
          />
        </Box>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            fullWidth
            onClick={() => onViewDetails(product)}
          >
            Details
          </Button>
          <Button
            variant="contained"
            size="small"
            fullWidth
            disabled={!product.inStock}
            onClick={() => onAddToCart(product, 1)}
            startIcon={<Add />}
          >
            Add to Cart
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

// Breadcrumb Component
const BreadcrumbNav = ({ currentPage, onNavigate }) => {
  const getBreadcrumbs = () => {
    switch (currentPage) {
      case 'cart':
        return [
          { label: 'Home', page: 'home' },
          { label: 'Shopping Cart', page: 'cart' }
        ];
             case 'dashboard':
         return [
           { label: 'Home', page: 'home' },
           { label: 'Dashboard', page: 'dashboard' }
         ];
      case 'checkout':
        return [
          { label: 'Home', page: 'home' },
          { label: 'Shopping Cart', page: 'cart' },
          { label: 'Checkout', page: 'checkout' }
        ];
      case 'about':
        return [
          { label: 'Home', page: 'home' },
          { label: 'About Us', page: 'about' }
        ];
      case 'contact':
        return [
          { label: 'Home', page: 'home' },
          { label: 'Contact Us', page: 'contact' }
        ];
      case 'faq':
        return [
          { label: 'Home', page: 'home' },
          { label: 'FAQ', page: 'faq' }
        ];
      case 'blog':
        return [
          { label: 'Home', page: 'home' },
          { label: 'Blog', page: 'blog' }
        ];
      
      default:
        return [{ label: 'Home', page: 'home' }];
    }
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <Box sx={{ py: 2, px: 3, backgroundColor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}>
      <Breadcrumbs aria-label="breadcrumb" sx={{ fontSize: '1.1rem' }}>
        {breadcrumbs.map((breadcrumb, index) => (
          <Typography
            key={breadcrumb.page}
            color={index === breadcrumbs.length - 1 ? 'text.primary' : 'inherit'}
            sx={{
              cursor: index === breadcrumbs.length - 1 ? 'default' : 'pointer',
              '&:hover': {
                color: index === breadcrumbs.length - 1 ? 'text.primary' : 'primary.main',
                textDecoration: index === breadcrumbs.length - 1 ? 'none' : 'underline'
              },
              fontWeight: index === breadcrumbs.length - 1 ? 'bold' : 'normal'
            }}
            onClick={() => index !== breadcrumbs.length - 1 && onNavigate(breadcrumb.page)}
          >
            {breadcrumb.label}
          </Typography>
        ))}
      </Breadcrumbs>
    </Box>
  );
};

// Cart Page Component
const CartPage = ({ cart, onUpdateQuantity, onRemoveItem, onCheckout, onNavigate }) => {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Box>
      <BreadcrumbNav currentPage="cart" onNavigate={onNavigate} />
      <Container maxWidth="xl">
        <Box sx={{ my: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' } }}>
            Shopping Cart ({itemCount} items)
          </Typography>
        
        {cart.length === 0 ? (
          <Card sx={{ p: 6, textAlign: 'center' }}>
            <ShoppingCart sx={{ fontSize: 80, color: 'text.secondary', mb: 3 }} />
            <Typography variant="h4" gutterBottom>
              Your cart is empty
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
              Add some products to get started!
            </Typography>
            <Button 
              variant="contained" 
              size="large" 
              onClick={() => onNavigate('home')}
              sx={{ fontSize: '1.1rem', px: 4, py: 1.5 }}
            >
              Continue Shopping
            </Button>
          </Card>
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Product</TableCell>
                          <TableCell>Price</TableCell>
                          <TableCell>Quantity</TableCell>
                          <TableCell>Total</TableCell>
                          <TableCell>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {cart.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <CardMedia
                                  component="img"
                                  width="60"
                                  height="60"
                                  image={item.image}
                                  alt={item.name}
                                  sx={{ objectFit: 'cover', borderRadius: 1, mr: 2 }}
                                />
                                <Box>
                                  <Typography variant="subtitle1">{item.name}</Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {item.category}
                                  </Typography>
                                </Box>
                              </Box>
                            </TableCell>
                            <TableCell>${item.price}</TableCell>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <IconButton 
                                  size="small" 
                                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                >
                                  <Remove />
                                </IconButton>
                                <Typography>{item.quantity}</Typography>
                                <IconButton 
                                  size="small" 
                                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                >
                                  <Add />
                                </IconButton>
                              </Box>
                            </TableCell>
                            <TableCell>${item.price * item.quantity}</TableCell>
                            <TableCell>
                              <IconButton 
                                color="error" 
                                onClick={() => onRemoveItem(item.id)}
                              >
                                <Delete />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Order Summary
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography>Subtotal ({itemCount} items):</Typography>
                      <Typography>${total}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography>Shipping:</Typography>
                      <Typography>Free</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography>Tax:</Typography>
                      <Typography>${(total * 0.08).toFixed(2)}</Typography>
                    </Box>
                    <Divider sx={{ my: 1 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="h6">Total:</Typography>
                      <Typography variant="h6" color="primary">
                        ${(total * 1.08).toFixed(2)}
                      </Typography>
                    </Box>
                  </Box>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={onCheckout}
                    startIcon={<Payment />}
                  >
                    Proceed to Checkout
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
        </Box>
      </Container>
    </Box>
  );
};

// Dashboard Page Component
const DashboardPage = ({ onNavigate, onLogout, user, setUser }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 1199,
      items: ['iPhone 15 Pro Max']
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      status: 'Shipped',
      total: 2499,
      items: ['MacBook Pro 16" M3']
    },
    {
      id: 'ORD-003',
      date: '2024-01-05',
      status: 'Processing',
      total: 399,
      items: ['Sony WH-1000XM5']
    }
  ];

  const handleEditProfile = () => {
    setIsEditing(true);
  };

  const [originalUser, setOriginalUser] = useState(user);

  const handleSaveProfile = () => {
    setOriginalUser({ ...user });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setUser({ ...originalUser });
    setIsEditing(false);
  };

  const handleLogout = () => {
    onLogout();
  };

  return (
    <Box>
      <BreadcrumbNav currentPage="dashboard" onNavigate={onNavigate} />
      <Container maxWidth="xl">
        <Box sx={{ my: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' } }}>
            Dashboard
          </Typography>
        
        <Grid container spacing={3}>
          {/* Sidebar */}
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Avatar sx={{ width: 100, height: 100, mx: 'auto', mb: 2 }}>
                  <AccountCircle sx={{ fontSize: 100 }} />
                </Avatar>
                <Typography variant="h6" gutterBottom>
                  {user.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {user.email}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Member since {user.joinDate}
                </Typography>
                
                <Box sx={{ mt: 3, mb: 2 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" color="primary">
                          {user.totalOrders}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Orders
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" color="primary">
                          ${user.totalSpent}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Spent
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>

                                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                   <Button 
                     variant="outlined" 
                     onClick={handleEditProfile}
                     disabled={isEditing}
                     fullWidth
                     startIcon={<Edit />}
                   >
                     Edit Profile
                   </Button>
                 </Box>
              </CardContent>
            </Card>
          </Grid>
          
          {/* Main Content */}
          <Grid item xs={12} md={9}>
            <Card>
              <CardContent>
                <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
                  <Tab label="Profile" />
                  <Tab label="Orders" />
                  <Tab label="Settings" />
                  <Tab label="Wishlist" />
                </Tabs>
                
                <Box sx={{ mt: 3 }}>
                                     {/* Profile Tab */}
                   {activeTab === 0 && (
                     <Box>
                       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                         <Typography variant="h5" gutterBottom>
                           Profile Information
                         </Typography>
                         <Button 
                           variant="outlined" 
                           color="error"
                           onClick={handleLogout}
                           startIcon={<Logout />}
                         >
                           Logout
                         </Button>
                       </Box>
                       
                       <Grid container spacing={3}>
                         {/* Basic Information */}
                         <Grid item xs={12} md={6}>
                           <Card>
                             <CardContent>
                               <Typography variant="h6" gutterBottom>
                                 Basic Information
                               </Typography>
                               <Grid container spacing={2}>
                                 <Grid item xs={12} sm={6}>
                                   <TextField
                                     fullWidth
                                     label="Full Name"
                                     value={user.name}
                                     onChange={(e) => setUser({...user, name: e.target.value})}
                                     disabled={!isEditing}
                                     size="small"
                                   />
                                 </Grid>
                                 <Grid item xs={12} sm={6}>
                                   <TextField
                                     fullWidth
                                     label="Username"
                                     value={user.username}
                                     onChange={(e) => setUser({...user, username: e.target.value})}
                                     disabled={!isEditing}
                                     size="small"
                                   />
                                 </Grid>
                                 <Grid item xs={12} sm={6}>
                                   <TextField
                                     fullWidth
                                     label="Email"
                                     type="email"
                                     value={user.email}
                                     onChange={(e) => setUser({...user, email: e.target.value})}
                                     disabled={!isEditing}
                                     size="small"
                                   />
                                 </Grid>
                                 <Grid item xs={12} sm={6}>
                                   <TextField
                                     fullWidth
                                     label="Phone"
                                     value={user.phone}
                                     onChange={(e) => setUser({...user, phone: e.target.value})}
                                     disabled={!isEditing}
                                     size="small"
                                   />
                                 </Grid>
                                 <Grid item xs={12} sm={6}>
                                   <TextField
                                     fullWidth
                                     label="Date of Birth"
                                     type="date"
                                     value={user.dateOfBirth}
                                     onChange={(e) => setUser({...user, dateOfBirth: e.target.value})}
                                     disabled={!isEditing}
                                     size="small"
                                     InputLabelProps={{ shrink: true }}
                                   />
                                 </Grid>
                                 <Grid item xs={12} sm={6}>
                                   <FormControl fullWidth size="small" disabled={!isEditing}>
                                     <InputLabel>Gender</InputLabel>
                                     <Select
                                       value={user.gender}
                                       label="Gender"
                                       onChange={(e) => setUser({...user, gender: e.target.value})}
                                     >
                                       <MenuItem value="Male">Male</MenuItem>
                                       <MenuItem value="Female">Female</MenuItem>
                                       <MenuItem value="Other">Other</MenuItem>
                                     </Select>
                                   </FormControl>
                                 </Grid>
                                 <Grid item xs={12}>
                                   <TextField
                                     fullWidth
                                     label="Address"
                                     value={user.address}
                                     onChange={(e) => setUser({...user, address: e.target.value})}
                                     multiline
                                     rows={2}
                                     disabled={!isEditing}
                                     size="small"
                                   />
                                 </Grid>
                               </Grid>
                             </CardContent>
                           </Card>
                         </Grid>
                         
                         {/* Account Settings */}
                         <Grid item xs={12} md={6}>
                           <Card>
                             <CardContent>
                               <Typography variant="h6" gutterBottom>
                                 Account Settings
                               </Typography>
                               
                               <Box sx={{ mb: 3 }}>
                                 <Typography variant="subtitle2" gutterBottom>
                                   Notification Preferences
                                 </Typography>
                                 <FormControlLabel
                                   control={
                                     <Checkbox 
                                       checked={user.preferences.emailNotifications}
                                       onChange={(e) => setUser({
                                         ...user, 
                                         preferences: {
                                           ...user.preferences, 
                                           emailNotifications: e.target.checked
                                         }
                                       })}
                                       disabled={!isEditing}
                                     />
                                   }
                                   label="Email notifications"
                                 />
                                 <FormControlLabel
                                   control={
                                     <Checkbox 
                                       checked={user.preferences.smsNotifications}
                                       onChange={(e) => setUser({
                                         ...user, 
                                         preferences: {
                                           ...user.preferences, 
                                           smsNotifications: e.target.checked
                                         }
                                       })}
                                       disabled={!isEditing}
                                     />
                                   }
                                   label="SMS notifications"
                                 />
                                 <FormControlLabel
                                   control={
                                     <Checkbox 
                                       checked={user.preferences.marketingEmails}
                                       onChange={(e) => setUser({
                                         ...user, 
                                         preferences: {
                                           ...user.preferences, 
                                           marketingEmails: e.target.checked
                                         }
                                       })}
                                       disabled={!isEditing}
                                     />
                                   }
                                   label="Marketing emails"
                                 />
                                 <FormControlLabel
                                   control={
                                     <Checkbox 
                                       checked={user.preferences.newsletter}
                                       onChange={(e) => setUser({
                                         ...user, 
                                         preferences: {
                                           ...user.preferences, 
                                           newsletter: e.target.checked
                                         }
                                       })}
                                       disabled={!isEditing}
                                     />
                                   }
                                   label="Newsletter subscription"
                                 />
                               </Box>
                               
                               <Box sx={{ mb: 3 }}>
                                 <Typography variant="subtitle2" gutterBottom>
                                   Security
                                 </Typography>
                                 <Button 
                                   variant="outlined" 
                                   startIcon={<Password />} 
                                   size="small"
                                   sx={{ mr: 1, mb: 1 }}
                                   disabled={!isEditing}
                                 >
                                   Change Password
                                 </Button>
                                 <Button 
                                   variant="outlined" 
                                   startIcon={<Security />}
                                   size="small"
                                   disabled={!isEditing}
                                 >
                                   Two-Factor Authentication
                                 </Button>
                               </Box>
                               
                               <Box>
                                 <Typography variant="subtitle2" gutterBottom>
                                   Account Information
                                 </Typography>
                                 <Typography variant="body2" color="text.secondary">
                                   Member since: {user.joinDate}
                                 </Typography>
                                 <Typography variant="body2" color="text.secondary">
                                   Total orders: {user.totalOrders}
                                 </Typography>
                                 <Typography variant="body2" color="text.secondary">
                                   Total spent: ${user.totalSpent}
                                 </Typography>
                               </Box>
                             </CardContent>
                           </Card>
                         </Grid>
                       </Grid>
                       
                       {isEditing && (
                         <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                           <Button 
                             variant="contained" 
                             onClick={handleSaveProfile}
                             startIcon={<Save />}
                           >
                             Save Changes
                           </Button>
                           <Button 
                             variant="outlined" 
                             onClick={handleCancelEdit}
                             startIcon={<Cancel />}
                           >
                             Cancel
                           </Button>
                         </Box>
                       )}
                     </Box>
                   )}
                  
                  {/* Orders Tab */}
                  {activeTab === 1 && (
                    <Box>
                      <Typography variant="h5" gutterBottom>
                        Order History
                      </Typography>
                      {orders.map((order) => (
                        <Card key={order.id} sx={{ mb: 2 }}>
                          <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Box>
                                <Typography variant="h6">{order.id}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                  {order.date} • {order.items.join(', ')}
                                </Typography>
                              </Box>
                              <Box sx={{ textAlign: 'right' }}>
                                <Typography variant="h6">${order.total}</Typography>
                                <Chip 
                                  label={order.status} 
                                  color={order.status === 'Delivered' ? 'success' : order.status === 'Shipped' ? 'warning' : 'info'}
                                  size="small"
                                />
                              </Box>
                            </Box>
                          </CardContent>
                        </Card>
                      ))}
                    </Box>
                  )}
                  
                  {/* Settings Tab */}
                  {activeTab === 2 && (
                    <Box>
                      <Typography variant="h5" gutterBottom>
                        Account Settings
                      </Typography>
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="h6" gutterBottom>
                          Notifications
                        </Typography>
                        <FormControlLabel
                          control={<Checkbox defaultChecked />}
                          label="Email notifications"
                        />
                        <FormControlLabel
                          control={<Checkbox defaultChecked />}
                          label="SMS notifications"
                        />
                        <FormControlLabel
                          control={<Checkbox />}
                          label="Marketing emails"
                        />
                      </Box>
                      
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="h6" gutterBottom>
                          Security
                        </Typography>
                        <Button variant="outlined" startIcon={<Password />} sx={{ mr: 2 }}>
                          Change Password
                        </Button>
                        <Button variant="outlined" startIcon={<Security />}>
                          Two-Factor Authentication
                        </Button>
                      </Box>
                    </Box>
                  )}

                  {/* Wishlist Tab */}
                  {activeTab === 3 && (
                    <Box>
                      <Typography variant="h5" gutterBottom>
                        My Wishlist
                      </Typography>
                      <Box sx={{ textAlign: 'center', py: 4 }}>
                        <Favorite sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                        <Typography variant="h6" gutterBottom>
                          Your wishlist is empty
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                          Start adding products to your wishlist to save them for later.
                        </Typography>
                        <Button 
                          variant="contained" 
                          onClick={() => onNavigate('home')}
                          startIcon={<ShoppingBag />}
                        >
                          Start Shopping
                        </Button>
                      </Box>
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        </Box>
      </Container>
    </Box>
  );
};

// Checkout Page Component
const CheckoutPage = ({ cart, onCompleteOrder }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA'
  });
  const [paymentMethod, setPaymentMethod] = useState('credit');

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = total * 0.08;
  const finalTotal = total + tax;

  const steps = ['Shipping Information', 'Payment Method', 'Review Order'];

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleComplete = () => {
    onCompleteOrder();
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" gutterBottom>
          Checkout
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                {activeStep === 0 && (
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Shipping Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="First Name"
                          value={shippingInfo.firstName}
                          onChange={(e) => setShippingInfo({...shippingInfo, firstName: e.target.value})}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Last Name"
                          value={shippingInfo.lastName}
                          onChange={(e) => setShippingInfo({...shippingInfo, lastName: e.target.value})}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Email"
                          value={shippingInfo.email}
                          onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Phone"
                          value={shippingInfo.phone}
                          onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Address"
                          value={shippingInfo.address}
                          onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          label="City"
                          value={shippingInfo.city}
                          onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          label="State"
                          value={shippingInfo.state}
                          onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          label="ZIP Code"
                          value={shippingInfo.zipCode}
                          onChange={(e) => setShippingInfo({...shippingInfo, zipCode: e.target.value})}
                        />
                      </Grid>
                    </Grid>
                  </Box>
                )}
                
                {activeStep === 1 && (
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Payment Method
                    </Typography>
                    <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                      <FormControlLabel value="credit" control={<Radio />} label="Credit Card" />
                      <FormControlLabel value="debit" control={<Radio />} label="Debit Card" />
                      <FormControlLabel value="paypal" control={<Radio />} label="PayPal" />
                    </RadioGroup>
                  </Box>
                )}
                
                {activeStep === 2 && (
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Review Order
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Please review your order details before completing the purchase.
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Order Summary
                </Typography>
                {cart.map((item) => (
                  <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">
                      {item.name} x {item.quantity}
                    </Typography>
                    <Typography variant="body2">${item.price * item.quantity}</Typography>
                  </Box>
                ))}
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography>Subtotal:</Typography>
                  <Typography>${total}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography>Tax:</Typography>
                  <Typography>${tax.toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6">Total:</Typography>
                  <Typography variant="h6" color="primary">${finalTotal.toFixed(2)}</Typography>
                </Box>
                
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {activeStep > 0 && (
                    <Button variant="outlined" onClick={handleBack} fullWidth>
                      Back
                    </Button>
                  )}
                  {activeStep < steps.length - 1 ? (
                    <Button variant="contained" onClick={handleNext} fullWidth>
                      Next
                    </Button>
                  ) : (
                    <Button variant="contained" onClick={handleComplete} fullWidth>
                      Complete Order
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

// HomePage Component
const HomePage = ({ onAddToCart, onViewDetails, isLoggedIn, user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [sortBy, setSortBy] = useState('featured');
  
  // Use the products data directly instead of fetching from API
  const [products] = useState([
    // Smartphones with correct image paths
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      price: 1199,
      originalPrice: 1299,
      image: '/images/products/smartphones/iPhone15ProMaxwhite.jpeg',
      category: 'Smartphones',
      rating: 4.8,
      reviews: 1247,
      inStock: true,
      description: 'Latest iPhone with advanced camera system and A17 Pro chip',
      features: ['A17 Pro Chip', '48MP Camera', '5G', 'Face ID', 'MagSafe'],
      colors: [
        { name: 'White', image: '/images/products/smartphones/iPhone15ProMaxwhite.jpeg' },
        { name: 'Grey', image: '/images/products/smartphones/iPhone15ProMaxgrey.jpeg' }
      ],
      storage: ['128GB', '256GB', '512GB', '1TB']
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra',
      price: 1299,
      originalPrice: 1399,
      image: '/images/products/smartphones/SamsungGalaxyS24Ultrapurple.jpeg',
      category: 'Smartphones',
      rating: 4.6,
      reviews: 987,
      inStock: true,
      description: 'Android flagship with S Pen and advanced AI features',
      features: ['S Pen', '200MP Camera', '5G', 'AI Features', 'Wireless Charging'],
      colors: [
        { name: 'Purple', image: '/images/products/smartphones/SamsungGalaxyS24Ultrapurple.jpeg' },
        { name: 'Grey', image: '/images/products/smartphones/SamsungGalaxyS24Ultragrey.jpeg' }
      ],
      storage: ['256GB', '512GB', '1TB']
    },
    {
      id: 3,
      name: 'Google Pixel 8 Pro',
      price: 999,
      originalPrice: 1099,
      image: '/images/products/smartphones/GooglePixel8Problack.jpeg',
      category: 'Smartphones',
      rating: 4.7,
      reviews: 756,
      inStock: true,
      description: 'AI-powered smartphone with exceptional camera capabilities',
      features: ['Google Tensor G3', '50MP Camera', '5G', 'Face Unlock', 'Wireless Charging'],
      colors: [
        { name: 'Black', image: '/images/products/smartphones/GooglePixel8Problack.jpeg' },
        { name: 'Sky Blue', image: '/images/products/smartphones/GooglePixel8Proskyblue.jpeg' }
      ],
      storage: ['128GB', '256GB', '512GB']
    },
    {
      id: 4,
      name: 'OnePlus 12',
      price: 799,
      originalPrice: 899,
      image: '/images/products/smartphones/OnePlus12black.jpeg',
      category: 'Smartphones',
      rating: 4.5,
      reviews: 634,
      inStock: true,
      description: 'Fast and smooth performance with Hasselblad camera system',
      features: ['Snapdragon 8 Gen 3', '50MP Camera', '5G', 'Fast Charging', 'OxygenOS'],
      colors: [
        { name: 'Black', image: '/images/products/smartphones/OnePlus12black.jpeg' },
        { name: 'Green', image: '/images/products/smartphones/OnePlus12green.jpeg' }
      ],
      storage: ['256GB', '512GB']
    },
    
    // Laptops
    {
      id: 5,
      name: 'MacBook Pro 16" M3',
      price: 2499,
      originalPrice: 2699,
      image: '/images/products/laptops/MacBookPro16M3silver.jpg',
      category: 'Laptops',
      rating: 4.9,
      reviews: 892,
      inStock: true,
      description: 'Professional laptop with M3 chip for ultimate performance',
      features: ['M3 Chip', '16GB RAM', '512GB SSD', 'Retina Display', 'Touch Bar'],
      colors: [
        { name: 'Silver', image: '/images/products/laptops/MacBookPro16M3silver.jpg' },
        { name: 'Black', image: '/images/products/laptops/MacBookPro16M3Black.jpg' }
      ],
      storage: ['512GB', '1TB', '2TB', '4TB']
    },
    {
      id: 6,
      name: 'Dell XPS 15',
      price: 1899,
      originalPrice: 2099,
      image: '/images/products/laptops/DellXPS15slider1.avif',
      category: 'Laptops',
      rating: 4.7,
      reviews: 567,
      inStock: true,
      description: 'Premium Windows laptop with stunning display and performance',
      features: ['Intel i7-13700H', '16GB RAM', '512GB SSD', '4K OLED Display', 'RTX 4050'],
      colors: [
        { name: 'Platinum Silver', image: '/images/products/laptops/DellXPS15slider1.avif' },
        { name: 'Frost White', image: '/images/products/laptops/DellXPS15slider2.avif' }
      ],
      sliderImages: [
        '/images/products/laptops/DellXPS15slider1.avif',
        '/images/products/laptops/DellXPS15slider2.avif',
        '/images/products/laptops/DellXPS15slider3.avif',
        '/images/products/laptops/DellXPS15slider4.avif',
        '/images/products/laptops/DellXPS15slider5.avif'
      ],
      storage: ['512GB', '1TB', '2TB']
    },
    
    // Audio
    {
      id: 7,
      name: 'Sony WH-1000XM5',
      price: 399,
      originalPrice: 449,
      image: '/images/products/audio/SonyWH1000XM5black.webp',
      category: 'Audio',
      rating: 4.7,
      reviews: 2156,
      inStock: true,
      description: 'Premium noise-cancelling wireless headphones with industry-leading sound quality',
      features: ['Noise Cancelling', '30hr Battery', 'Quick Charge', 'Touch Controls', 'LDAC'],
      colors: [
        { name: 'Black', image: '/images/products/audio/SonyWH1000XM5black.webp' },
        { name: 'White', image: '/images/products/audio/SonyWH1000XM5white.webp' }
      ],
      storage: ['N/A']
    },
    {
      id: 8,
      name: 'Apple AirPods Pro 2',
      price: 249,
      originalPrice: 279,
      image: '/images/products/audio/AppleAirPodsPro2slider1.jpg',
      category: 'Audio',
      rating: 4.8,
      reviews: 1892,
      inStock: true,
      description: 'Wireless earbuds with active noise cancellation and spatial audio',
      features: ['Active Noise Cancellation', 'Spatial Audio', 'Sweat Resistant', 'MagSafe Charging', 'Adaptive EQ'],
      colors: [
        { name: 'White', image: '/images/products/audio/AppleAirPodsPro2slider1.jpg' }
      ],
      sliderImages: [
        '/images/products/audio/AppleAirPodsPro2slider1.jpg',
        '/images/products/audio/AppleAirPodsPro2slider2.jpg',
        '/images/products/audio/AppleAirPodsPro2slider3.jpg',
        '/images/products/audio/AppleAirPodsPro2slider4.jpg',
        '/images/products/audio/AppleAirPodsPro2slider5.jpg',
        '/images/products/audio/AppleAirPodsPro2slider6.jpg',
        '/images/products/audio/AppleAirPodsPro2slider7.jpg'
      ],
      storage: ['N/A']
    },
    
    // Tablets
    {
      id: 9,
      name: 'Apple iPad Pro 12.9" M2',
      price: 1099,
      originalPrice: 1199,
      image: '/images/products/tablets/AppleiPadProsilverslider1.jpg',
      category: 'Tablets',
      rating: 4.8,
      reviews: 743,
      inStock: true,
      description: 'Professional tablet with M2 chip and Liquid Retina display',
      features: ['M2 Chip', '12.9" Display', 'Apple Pencil', '5G', 'Face ID', 'ProMotion 120Hz'],
      colors: [
        { name: 'Silver', image: '/images/products/tablets/AppleiPadProsilverslider1.jpg' },
        { name: 'Gray', image: '/images/products/tablets/AppleiPadPrograyslider1.jpg' }
      ],
      sliderImages: [
        '/images/products/tablets/AppleiPadProsilverslider1.jpg',
        '/images/products/tablets/AppleiPadProsilverslider2.jpg',
        '/images/products/tablets/AppleiPadProsilverslider3.jpg',
        '/images/products/tablets/AppleiPadProsilverslider4.jpg'
      ],
      storage: ['128GB', '256GB', '512GB', '1TB', '2TB']
    },
    {
      id: 10,
      name: 'Samsung Galaxy Tab S9 Ultra',
      price: 999,
      originalPrice: 1099,
      image: '/images/products/tablets/SamsungTabS9Ultragraphiteslider1.png',
      category: 'Tablets',
      rating: 4.7,
      reviews: 456,
      inStock: true,
      description: 'Large Android tablet with S Pen and AMOLED display',
      features: ['Snapdragon 8 Gen 2', '14.6" AMOLED', 'S Pen', '5G', 'Fingerprint Scanner', '120Hz Refresh Rate'],
      colors: [
        { name: 'Graphite', image: '/images/products/tablets/SamsungTabS9Ultragraphiteslider1.png' }
      ],
      sliderImages: [
        '/images/products/tablets/SamsungTabS9Ultragraphiteslider1.png',
        '/images/products/tablets/SamsungTabS9Ultragraphiteslider2.png',
        '/images/products/tablets/SamsungTabS9Ultragraphiteslider3.png',
        '/images/products/tablets/SamsungTabS9Ultragraphiteslider4.png'
      ],
      storage: ['128GB', '256GB', '512GB']
    },
    
    // Gaming
    {
      id: 11,
      name: 'PlayStation 5',
      price: 499,
      originalPrice: 599,
      image: '/images/products/gaming/PlayStation5slider1.jpg',
      category: 'Gaming',
      rating: 4.8,
      reviews: 3421,
      inStock: true,
      description: 'Next-generation gaming console with lightning-fast loading',
      features: ['4K Gaming', 'Ray Tracing', '3D Audio', 'DualSense Controller', '825GB SSD'],
      colors: [
        { name: 'White', image: '/images/products/gaming/PlayStation5slider1.jpg' }
      ],
      sliderImages: [
        '/images/products/gaming/PlayStation5slider1.jpg',
        '/images/products/gaming/PlayStation5slider2.jpg',
        '/images/products/gaming/PlayStation5slider3.jpg',
        '/images/products/gaming/PlayStation5slider4.jpg'
      ],
      storage: ['825GB']
    },
    {
      id: 12,
      name: 'Xbox Series X',
      price: 499,
      originalPrice: 599,
      image: '/images/products/gaming/XboxSeriesXslider1.jpg',
      category: 'Gaming',
      rating: 4.7,
      reviews: 2891,
      inStock: true,
      description: 'Most powerful Xbox ever with 4K gaming',
      features: ['4K Gaming', 'Ray Tracing', 'Quick Resume', 'Game Pass', '1TB SSD'],
      colors: [
        { name: 'Black', image: '/images/products/gaming/XboxSeriesXslider1.jpg' }
      ],
      sliderImages: [
        '/images/products/gaming/XboxSeriesXslider1.jpg',
        '/images/products/gaming/XboxSeriesXslider2.jpg',
        '/images/products/gaming/XboxSeriesXslider3.jpg',
        '/images/products/gaming/XboxSeriesXslider4.jpg'
      ],
      storage: ['1TB']
    },
    
         // Drones
     {
       id: 15,
       name: 'DJI Mini 3 Pro',
       price: 759,
       originalPrice: 899,
       image: '/images/products/drones/DJIMini3Proslider1.jpg',
       category: 'Drones',
       rating: 4.5,
       reviews: 432,
       inStock: true,
       description: 'Compact drone with 4K camera and obstacle avoidance',
       features: ['4K Camera', 'Obstacle Avoidance', '34min Flight', 'GPS', 'Return to Home', 'Under 250g'],
       colors: [
         { name: 'Gray', image: '/images/products/drones/DJIMini3Proslider1.jpg' },
         { name: 'White', image: '/images/products/drones/DJIMini3Proslider2.jpg' }
       ],
       sliderImages: [
         '/images/products/drones/DJIMini3Proslider1.jpg',
         '/images/products/drones/DJIMini3Proslider2.jpg',
         '/images/products/drones/DJIMini3Proslider3.jpg',
         '/images/products/drones/DJIMini3Proslider4.jpg'
       ],
       storage: ['N/A']
     },
     {
       id: 16,
       name: 'DJI Air 2S',
       price: 999,
       originalPrice: 1199,
       image: '/images/products/drones/DJIAir2Sslider1.jpg',
       category: 'Drones',
       rating: 4.6,
       reviews: 298,
       inStock: true,
       description: 'Advanced drone with 1-inch sensor and 5.4K video',
       features: ['1-inch Sensor', '5.4K Video', 'MasterShots', '31min Flight', 'O3 Transmission', 'Advanced Obstacle Sensing'],
       colors: [
         { name: 'Gray', image: '/images/products/drones/DJIAir2Sslider1.jpg' }
       ],
       sliderImages: [
         '/images/products/drones/DJIAir2Sslider1.jpg',
         '/images/products/drones/DJIAir2Sslider2.jpg',
         '/images/products/drones/DJIAir2Sslider3.jpg',
         '/images/products/drones/DJIAir2Sslider4.jpg'
       ],
       storage: ['N/A']
     },
     
     // Wearables
     {
       id: 17,
       name: 'Apple Watch Series 9',
       price: 399,
       originalPrice: 449,
       image: '/images/products/wearables/AppleWatch9slider1.jpg',
       category: 'Wearables',
       rating: 4.8,
       reviews: 1892,
       inStock: true,
       description: 'Advanced smartwatch with health monitoring features',
       features: ['S9 Chip', 'Heart Rate Monitor', 'ECG', 'GPS', 'Water Resistant', 'Always-On Display'],
       sliderImages: [
         '/images/products/wearables/AppleWatch9slider1.jpg',
         '/images/products/wearables/AppleWatch9slider2.jpg',
         '/images/products/wearables/AppleWatch9slider3.jpg',
         '/images/products/wearables/AppleWatch9slider4.jpg'
       ],
       storage: ['32GB']
     },
     {
       id: 18,
       name: 'Samsung Galaxy Watch 6',
       price: 349,
       originalPrice: 399,
       image: '/images/products/wearables/SamsungWatch6slider1.jpg',
       category: 'Wearables',
       rating: 4.6,
       reviews: 945,
       inStock: true,
       description: 'Android smartwatch with advanced health tracking',
       features: ['Wear OS', 'Heart Rate Monitor', 'Blood Pressure', 'GPS', '5ATM Water Resistant', 'Rotating Bezel'],
       sliderImages: [
         '/images/products/wearables/SamsungWatch6slider1.jpg',
         '/images/products/wearables/SamsungWatch6slider2.jpg',
         '/images/products/wearables/SamsungWatch6slider3.jpg',
         '/images/products/wearables/SamsungWatch6slider4.jpg'
       ],
       storage: ['16GB']
     }
  ]);
  
  // Define categories with correct counts
  const categories = [
    { name: 'All Products', count: products.length },
    { name: 'Smartphones', count: products.filter(p => p.category === 'Smartphones').length },
    { name: 'Laptops', count: products.filter(p => p.category === 'Laptops').length },
    { name: 'Audio', count: products.filter(p => p.category === 'Audio').length },
    { name: 'Tablets', count: products.filter(p => p.category === 'Tablets').length },
    { name: 'Gaming', count: products.filter(p => p.category === 'Gaming').length },
    { name: 'Wearables', count: products.filter(p => p.category === 'Wearables').length },
    { name: 'Drones', count: products.filter(p => p.category === 'Drones').length }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Products' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return b.id - a.id;
      default: return 0;
    }
  });

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Box sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: 3,
          p: 4,
          mb: 4,
          textAlign: 'center'
        }}>
          <Typography variant="h2" component="h1" gutterBottom>
            {isLoggedIn ? `Hey ${user.name}!` : 'Welcome to TechStore'}
          </Typography>
          <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3 }}>
            {isLoggedIn ? 'Ready to discover amazing tech?' : 'Discover the Latest in Technology'}
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{ backgroundColor: 'white', color: 'primary.main' }}
            startIcon={<ShoppingBag />}
          >
            Shop Now
          </Button>
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Shop by Category
          </Typography>
          <Grid container spacing={2}>
            {categories.map((category) => (
              <Grid item xs={6} sm={4} md={2} key={category.name}>
                <Card 
                  sx={{ 
                    textAlign: 'center', 
                    cursor: 'pointer',
                    backgroundColor: selectedCategory === category.name ? 'primary.main' : 'white',
                    color: selectedCategory === category.name ? 'white' : 'inherit',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                    }
                  }}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  <CardContent>
                    <Typography variant="h6">{category.name}</Typography>
                    <Typography variant="body2">{category.count} items</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h4">
              {selectedCategory === 'All Products' ? 'All Products' : selectedCategory}
            </Typography>
            <FormControl size="small">
              <InputLabel>Sort by</InputLabel>
              <Select
                value={sortBy}
                label="Sort by"
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="featured">Featured</MenuItem>
                <MenuItem value="price-low">Price: Low to High</MenuItem>
                <MenuItem value="price-high">Price: High to Low</MenuItem>
                <MenuItem value="rating">Highest Rated</MenuItem>
                <MenuItem value="newest">Newest</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {sortedProducts.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6" color="text.secondary">
                No products found matching your criteria.
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {sortedProducts.map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <ProductCard 
                    product={product} 
                    onAddToCart={onAddToCart}
                    onViewDetails={onViewDetails}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      </Box>
    </Container>
  );
};

// Footer Component
const Footer = ({ onNavigate }) => (
  <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'white', py: 4, mt: 'auto' }}>
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        <Grid item xs={12} md={3}>
          <Typography variant="h6" gutterBottom>TechStore</Typography>
          <Typography variant="body2" paragraph>
            Your trusted destination for the latest technology products.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton color="inherit" size="small" title="Facebook"><Facebook /></IconButton>
            <IconButton color="inherit" size="small" title="Twitter"><Twitter /></IconButton>
            <IconButton color="inherit" size="small" title="Instagram"><Instagram /></IconButton>
            <IconButton color="inherit" size="small" title="YouTube"><YouTube /></IconButton>
          </Box>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography variant="h6" gutterBottom>Quick Links</Typography>
          <List dense>
            <ListItem sx={{ px: 0 }} button onClick={() => onNavigate('about')}>
              <ListItemIcon><About sx={{ color: 'white', fontSize: 20 }} /></ListItemIcon>
              <ListItemText primary="About Us" />
            </ListItem>
            <ListItem sx={{ px: 0 }} button onClick={() => onNavigate('contact')}>
              <ListItemIcon><Contact sx={{ color: 'white', fontSize: 20 }} /></ListItemIcon>
              <ListItemText primary="Contact" />
            </ListItem>
                         <ListItem sx={{ px: 0 }} button onClick={() => onNavigate('blog')}>
               <ListItemIcon><Blog sx={{ color: 'white', fontSize: 20 }} /></ListItemIcon>
               <ListItemText primary="Blog" />
             </ListItem>
          </List>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography variant="h6" gutterBottom>Customer Service</Typography>
          <List dense>
            <ListItem sx={{ px: 0 }} button onClick={() => onNavigate('faq')}>
              <ListItemIcon><Help sx={{ color: 'white', fontSize: 20 }} /></ListItemIcon>
              <ListItemText primary="Help Center" />
            </ListItem>
            <ListItem sx={{ px: 0 }} button onClick={() => onNavigate('faq')}>
              <ListItemIcon><Returns sx={{ color: 'white', fontSize: 20 }} /></ListItemIcon>
              <ListItemText primary="Returns & Exchanges" />
            </ListItem>
            <ListItem sx={{ px: 0 }} button onClick={() => onNavigate('faq')}>
              <ListItemIcon><Shipping sx={{ color: 'white', fontSize: 20 }} /></ListItemIcon>
              <ListItemText primary="Shipping Info" />
            </ListItem>
            <ListItem sx={{ px: 0 }} button onClick={() => onNavigate('faq')}>
              <ListItemIcon><Support sx={{ color: 'white', fontSize: 20 }} /></ListItemIcon>
              <ListItemText primary="Size Guide" />
            </ListItem>
          </List>
        </Grid>
        <Grid item xs={12} md={3}>
          <Typography variant="h6" gutterBottom>Contact Info</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Email sx={{ mr: 1, fontSize: 20 }} />
            <Typography variant="body2">support@techstore.com</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Phone sx={{ mr: 1, fontSize: 20 }} />
            <Typography variant="body2">+1 (555) 123-4567</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <LocationOn sx={{ mr: 1, fontSize: 20 }} />
            <Typography variant="body2">123 Tech Street, Silicon Valley, CA</Typography>
          </Box>
          <Button 
            variant="outlined" 
            size="small" 
            startIcon={<Chat />} 
            sx={{ color: 'white', borderColor: 'white' }}
            onClick={() => alert('Live chat feature coming soon!')}
          >
            Live Chat
          </Button>
        </Grid>
      </Grid>
      <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.2)' }} />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <Typography variant="body2">© 2025 TechStore. All rights reserved.</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Typography variant="body2" sx={{ cursor: 'pointer' }} onClick={() => alert('Privacy Policy - Coming Soon!')}>
            Privacy Policy
          </Typography>
          <Typography variant="body2" sx={{ cursor: 'pointer' }} onClick={() => alert('Terms of Service - Coming Soon!')}>
            Terms of Service
          </Typography>
          <Typography variant="body2" sx={{ cursor: 'pointer' }} onClick={() => alert('Cookie Policy - Coming Soon!')}>
            Cookie Policy
          </Typography>
        </Box>
      </Box>
    </Container>
  </Box>
);

// About Page Component
const AboutPage = () => (
  <Container maxWidth="lg">
    <Box sx={{ my: 4 }}>
      <Typography variant="h3" gutterBottom>
        About TechStore
      </Typography>
      <Typography variant="h6" color="text.secondary" paragraph>
        Your Trusted Technology Partner Since 2020
      </Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Our Story
              </Typography>
              <Typography paragraph>
                Founded in 2020, TechStore has been at the forefront of technology retail, 
                providing customers with the latest and greatest in tech innovation. 
                We started with a simple mission: to make cutting-edge technology 
                accessible to everyone.
              </Typography>
              <Typography paragraph>
                Today, we're proud to serve millions of customers worldwide, 
                offering everything from smartphones and laptops to drones and smart home devices. 
                Our commitment to quality, customer service, and competitive pricing 
                has made us a trusted name in the technology industry.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Our Mission
              </Typography>
              <Typography paragraph>
                To provide exceptional technology products and services that enhance 
                our customers' lives while maintaining the highest standards of 
                quality, innovation, and customer satisfaction.
              </Typography>
              <Typography variant="h6" gutterBottom>
                Core Values
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon><CheckCircle color="primary" /></ListItemIcon>
                  <ListItemText primary="Quality Assurance" secondary="Every product meets our high standards" />
                </ListItem>
                <ListItem>
                  <ListItemIcon><Support color="primary" /></ListItemIcon>
                  <ListItemText primary="Customer First" secondary="Your satisfaction is our priority" />
                </ListItem>
                <ListItem>
                  <ListItemIcon><Security color="primary" /></ListItemIcon>
                  <ListItemText primary="Trust & Security" secondary="Your data and privacy are protected" />
                </ListItem>
                <ListItem>
                  <ListItemIcon><Refresh color="primary" /></ListItemIcon>
                  <ListItemText primary="Innovation" secondary="Always staying ahead of technology trends" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  </Container>
);

// Contact Page Component
const ContactPage = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" gutterBottom>
          Contact Us
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          We're here to help! Get in touch with us.
        </Typography>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Get in Touch
                </Typography>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Email sx={{ mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="subtitle1">Email</Typography>
                      <Typography variant="body2" color="text.secondary">
                        support@techstore.com
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Phone sx={{ mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="subtitle1">Phone</Typography>
                      <Typography variant="body2" color="text.secondary">
                        +1 (555) 123-4567
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <LocationOn sx={{ mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="subtitle1">Address</Typography>
                      <Typography variant="body2" color="text.secondary">
                        123 Tech Street<br />
                        Silicon Valley, CA 94025<br />
                        United States
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Chat sx={{ mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="subtitle1">Live Chat</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Available 24/7
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Send us a Message
                </Typography>
                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    margin="normal"
                    required
                  />
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    margin="normal"
                    required
                  />
                  <TextField
                    fullWidth
                    label="Subject"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    margin="normal"
                    required
                  />
                  <TextField
                    fullWidth
                    label="Message"
                    multiline
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    margin="normal"
                    required
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    sx={{ mt: 2 }}
                  >
                    Send Message
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

// FAQ Page Component
const FAQPage = () => {
  const faqs = [
    {
      question: "How do I track my order?",
      answer: "You can track your order by logging into your account and visiting the 'Order History' section. You'll receive tracking information via email once your order ships."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for most items. Products must be in original condition with all packaging. Some items may have different return policies."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location. You can check shipping options during checkout."
    },
    {
      question: "How can I contact customer support?",
      answer: "You can reach our customer support team via email at support@techstore.com, phone at +1 (555) 123-4567, or through our live chat feature available 24/7."
    },
    {
      question: "Are your products authentic?",
      answer: "Yes, all our products are 100% authentic and come with manufacturer warranties. We only partner with authorized distributors and manufacturers."
    },
    {
      question: "Do you offer warranty on products?",
      answer: "Yes, all products come with manufacturer warranties. Extended warranty options are available for most items at additional cost."
    }
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" gutterBottom>
          Frequently Asked Questions
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Find answers to common questions about our products and services.
        </Typography>
        
        <Card>
          <CardContent>
            {faqs.map((faq, index) => (
              <Accordion key={index}>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6">{faq.question}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>{faq.answer}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

// Login Page Component
const LoginPage = ({ onLogin, onNavigate }) => {
  const [loginForm, setLoginForm] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFacebookLogin = async () => {
    setLoading(true);
    try {
      // Simulate Facebook OAuth flow
      const mockAccessToken = 'fb_' + Math.random().toString(36).substr(2, 9);
      
              const response = await fetch('/auth/facebook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ access_token: mockAccessToken }),
      });

      if (response.ok) {
        const data = await response.json();
        // Create user data for the app
        const userData = {
          name: `Facebook User ${mockAccessToken.slice(-4)}`,
          email: `fb_${mockAccessToken.slice(-4)}@facebook.com`,
          phone: '+1 (555) 123-4567',
          address: '123 Main St, City, State 12345',
          joinDate: new Date().toISOString().split('T')[0],
          totalOrders: 0,
          totalSpent: 0,
          username: `fb_${mockAccessToken.slice(-4)}`,
          dateOfBirth: '1990-05-15',
          gender: 'Male',
          preferences: {
            emailNotifications: true,
            smsNotifications: true,
            marketingEmails: false,
            newsletter: true
          }
        };
        onLogin(userData);
        onNavigate('home');
      } else {
        console.error('Facebook login failed');
      }
    } catch (error) {
      console.error('Facebook login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      // Simulate Google OAuth flow
      const mockIdToken = 'google_' + Math.random().toString(36).substr(2, 9);
      
              const response = await fetch('/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id_token: mockIdToken }),
      });

      if (response.ok) {
        const data = await response.json();
        // Create user data for the app
        const userData = {
          name: `Google User ${mockIdToken.slice(-4)}`,
          email: `google_${mockIdToken.slice(-4)}@google.com`,
          phone: '+1 (555) 123-4567',
          address: '123 Main St, City, State 12345',
          joinDate: new Date().toISOString().split('T')[0],
          totalOrders: 0,
          totalSpent: 0,
          username: `google_${mockIdToken.slice(-4)}`,
          dateOfBirth: '1990-05-15',
          gender: 'Male',
          preferences: {
            emailNotifications: true,
            smsNotifications: true,
            marketingEmails: false,
            newsletter: true
          }
        };
        onLogin(userData);
        onNavigate('home');
      } else {
        console.error('Google login failed');
      }
    } catch (error) {
      console.error('Google login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login with user data
    const userData = {
      name: loginForm.name || loginForm.email.split('@')[0], // Use name or email prefix
      email: loginForm.email,
      phone: '+1 (555) 123-4567',
      address: '123 Main St, City, State 12345',
      joinDate: new Date().toISOString().split('T')[0],
      totalOrders: 15,
      totalSpent: 8547,
      username: loginForm.email.split('@')[0],
      dateOfBirth: '1990-05-15',
      gender: 'Male',
      preferences: {
        emailNotifications: true,
        smsNotifications: true,
        marketingEmails: false,
        newsletter: true
      }
    };
    onLogin(userData);
    onNavigate('home');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    // Simulate registration with user data
    const userData = {
      name: loginForm.name || loginForm.email.split('@')[0], // Use name or email prefix
      email: loginForm.email,
      phone: '+1 (555) 123-4567',
      address: '123 Main St, City, State 12345',
      joinDate: new Date().toISOString().split('T')[0],
      totalOrders: 0,
      totalSpent: 0,
      username: loginForm.email.split('@')[0],
      dateOfBirth: '1990-05-15',
      gender: 'Male',
      preferences: {
        emailNotifications: true,
        smsNotifications: true,
        marketingEmails: false,
        newsletter: true
      }
    };
    onLogin(userData);
    onNavigate('home');
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      py: 4
    }}>
      <Container maxWidth="sm">
        <Card sx={{ p: 4, borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
              {isRegistering ? 'Create Account' : 'Welcome Back'}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {isRegistering ? 'Join TechStore today' : 'Sign in to your TechStore account'}
            </Typography>
          </Box>

          <Box component="form" onSubmit={isRegistering ? handleRegister : handleSubmit}>
            {isRegistering && (
              <TextField
                fullWidth
                label="Full Name"
                value={loginForm.name}
                onChange={(e) => setLoginForm({...loginForm, name: e.target.value})}
                margin="normal"
                required
                sx={{ mb: 2 }}
              />
            )}
            
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={loginForm.email}
              onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
              margin="normal"
              required
              sx={{ mb: 2 }}
            />
            
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={loginForm.password}
              onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
              margin="normal"
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 3 }}
            />

            {!isRegistering && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <FormControlLabel
                  control={<Checkbox />}
                  label="Remember me"
                />
                <Typography 
                  variant="body2" 
                  color="primary" 
                  sx={{ cursor: 'pointer' }}
                  onClick={() => alert('Forgot password feature coming soon!')}
                >
                  Forgot password?
                </Typography>
              </Box>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ 
                mb: 3, 
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600
              }}
            >
              {isRegistering ? 'Create Account' : 'Sign In'}
            </Button>

            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                {isRegistering ? 'Already have an account?' : "Don't have an account?"}
                <Typography 
                  component="span" 
                  variant="body2" 
                  color="primary" 
                  sx={{ cursor: 'pointer', ml: 1 }}
                  onClick={() => setIsRegistering(!isRegistering)}
                >
                  {isRegistering ? 'Sign in' : 'Sign up'}
                </Typography>
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }}>
              <Typography variant="body2" color="text.secondary">or</Typography>
            </Divider>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Facebook />}
                sx={{ py: 1.5 }}
                onClick={handleFacebookLogin}
                disabled={loading}
              >
                {loading ? 'Connecting...' : 'Facebook'}
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Google />}
                sx={{ py: 1.5 }}
                onClick={handleGoogleLogin}
                disabled={loading}
              >
                {loading ? 'Connecting...' : 'Google'}
              </Button>
            </Box>
          </Box>
        </Card>
      </Container>
    </Box>
  );
};

// Blog Page Component
const BlogPage = () => {
  const [blogPosts, setBlogPosts] = useState([
    {
      id: 1,
      title: "iPhone 16 Pro Leaks: Revolutionary Camera System Revealed",
      excerpt: "Latest leaks suggest Apple is working on a groundbreaking camera system with AI-powered features that could change mobile photography forever.",
      author: "Alex Thompson",
      date: new Date().toISOString().split('T')[0],
      image: "https://via.placeholder.com/400x200/1976d2/ffffff?text=iPhone+16+Leaks",
      category: "Breaking News",
      views: 15420,
      readTime: "3 min read",
      trending: true
    },
    {
      id: 2,
      title: "Samsung Galaxy S25 Ultra: 200MP Camera Confirmed",
      excerpt: "Samsung officially confirms the Galaxy S25 Ultra will feature a 200MP main camera with advanced AI processing capabilities.",
      author: "Sarah Kim",
      date: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
      image: "https://via.placeholder.com/400x200/9c27b0/ffffff?text=Galaxy+S25+Ultra",
      category: "Breaking News",
      views: 12890,
      readTime: "4 min read",
      trending: true
    },
    {
      id: 3,
      title: "PlayStation 6 Development Confirmed by Sony",
      excerpt: "Sony has officially announced that development of the PlayStation 6 has begun, with revolutionary features planned.",
      author: "Mike Rodriguez",
      date: new Date(Date.now() - 172800000).toISOString().split('T')[0], // 2 days ago
      image: "https://via.placeholder.com/400x200/003791/ffffff?text=PlayStation+6",
      category: "Gaming",
      views: 9876,
      readTime: "5 min read",
      trending: true
    },
    {
      id: 4,
      title: "Apple Vision Pro 2: AR Revolution Continues",
      excerpt: "Apple's next-generation AR headset promises to revolutionize how we interact with digital content in the real world.",
      author: "Emma Wilson",
      date: new Date(Date.now() - 259200000).toISOString().split('T')[0], // 3 days ago
      image: "https://via.placeholder.com/400x200/000000/ffffff?text=Vision+Pro+2",
      category: "AR/VR",
      views: 7654,
      readTime: "6 min read",
      trending: false
    },
    {
      id: 5,
      title: "Tesla Phone: Elon Musk's Smartphone Project",
      excerpt: "Rumors suggest Tesla is developing its own smartphone with unique features that could challenge Apple and Samsung.",
      author: "David Chen",
      date: new Date(Date.now() - 345600000).toISOString().split('T')[0], // 4 days ago
      image: "https://via.placeholder.com/400x200/ff5722/ffffff?text=Tesla+Phone",
      category: "Rumors",
      views: 5432,
      readTime: "4 min read",
      trending: false
    },
    {
      id: 6,
      title: "Google Pixel 9: AI-First Smartphone Announced",
      excerpt: "Google announces the Pixel 9 with unprecedented AI capabilities, including real-time translation and advanced photo editing.",
      author: "Lisa Park",
      date: new Date(Date.now() - 432000000).toISOString().split('T')[0], // 5 days ago
      image: "https://via.placeholder.com/400x200/4285f4/ffffff?text=Pixel+9",
      category: "Breaking News",
      views: 8765,
      readTime: "3 min read",
      trending: true
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('latest');

  const categories = ['All', 'Breaking News', 'Gaming', 'AR/VR', 'Rumors', 'Reviews'];

  const filteredPosts = blogPosts.filter(post => 
    selectedCategory === 'All' || post.category === selectedCategory
  );

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'latest':
        return new Date(b.date) - new Date(a.date);
      case 'trending':
        return b.views - a.views;
      case 'oldest':
        return new Date(a.date) - new Date(b.date);
      default:
        return 0;
    }
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays === 0) return 'Today';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' } }}>
          TechStore Blog
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Stay updated with the latest technology trends and breaking news.
        </Typography>
        
        {/* Filters and Sorting */}
        <Box sx={{ mb: 4, display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
          <Typography variant="h6" sx={{ mr: 2 }}>Categories:</Typography>
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              onClick={() => setSelectedCategory(category)}
              color={selectedCategory === category ? 'primary' : 'default'}
              variant={selectedCategory === category ? 'filled' : 'outlined'}
              sx={{ cursor: 'pointer' }}
            />
          ))}
          
          <Box sx={{ ml: 'auto' }}>
            <FormControl size="small">
              <InputLabel>Sort by</InputLabel>
              <Select
                value={sortBy}
                label="Sort by"
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="latest">Latest</MenuItem>
                <MenuItem value="trending">Trending</MenuItem>
                <MenuItem value="oldest">Oldest</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
        
        <Grid container spacing={4}>
          {sortedPosts.map((post) => (
            <Grid item xs={12} md={6} lg={4} key={post.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={post.image}
                    alt={post.title}
                  />
                  {post.trending && (
                    <Chip
                      label="🔥 Trending"
                      color="error"
                      size="small"
                      sx={{ position: 'absolute', top: 10, left: 10 }}
                    />
                  )}
                  <Chip
                    label={post.category}
                    size="small"
                    sx={{ position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.7)', color: 'white' }}
                  />
                </Box>
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {post.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph sx={{ flexGrow: 1 }}>
                    {post.excerpt}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      By {post.author}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(post.date)}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      👁️ {post.views.toLocaleString()} views
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      ⏱️ {post.readTime}
                    </Typography>
                  </Box>
                  
                  <Button variant="contained" fullWidth>
                    Read Full Article
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        
        {sortedPosts.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No articles found in this category.
            </Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
};



// Product Details Dialog Component
const ProductDetailsDialog = ({ product, open, onClose, onAddToCart }) => {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [currentSliderIndex, setCurrentSliderIndex] = useState(0);

  // Reset states when dialog opens or product changes
  useEffect(() => {
    if (open && product) {
      setSelectedColor(0);
      setSelectedStorage(0);
      setQuantity(1);
      setCurrentSliderIndex(0);
    }
  }, [open, product]);

  if (!product) return null;

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const getCurrentImage = () => {
    // If product has slider images, use the current slider index
    if (product.sliderImages && product.sliderImages.length > 0) {
      return product.sliderImages[currentSliderIndex];
    }
    // If product has colors with images, use the selected color
    if (product.colors && product.colors.length > 0 && Array.isArray(product.colors)) {
      return product.colors[selectedColor]?.image || product.image;
    }
    return product.image;
  };

  const handleSliderNext = () => {
    if (product.sliderImages && product.sliderImages.length > 0) {
      setCurrentSliderIndex((prev) => (prev + 1) % product.sliderImages.length);
    }
  };

  const handleSliderPrev = () => {
    if (product.sliderImages && product.sliderImages.length > 0) {
      setCurrentSliderIndex((prev) => 
        prev === 0 ? product.sliderImages.length - 1 : prev - 1
      );
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3 }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" component="div">
            {product.name}
          </Typography>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'relative' }}>
              {discount > 0 && (
                <Chip
                  label={`-${discount}% OFF`}
                  color="error"
                  size="small"
                  sx={{ position: 'absolute', top: 10, left: 10, zIndex: 1 }}
                />
              )}
              
              {/* Slider Navigation Buttons */}
              {product.sliderImages && product.sliderImages.length > 1 && (
                <>
                  <IconButton
                    onClick={handleSliderPrev}
                    sx={{
                      position: 'absolute',
                      left: 10,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      zIndex: 2,
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 1)'
                      }
                    }}
                  >
                    <NavigateBefore />
                  </IconButton>
                  <IconButton
                    onClick={handleSliderNext}
                    sx={{
                      position: 'absolute',
                      right: 10,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      zIndex: 2,
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 1)'
                      }
                    }}
                  >
                    <NavigateNext />
                  </IconButton>
                </>
              )}
              
              <img
                src={getCurrentImage()}
                alt={product.name}
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: 8,
                  objectFit: 'contain',
                  objectPosition: 'center',
                  backgroundColor: '#f8f9fa',
                  maxHeight: '400px'
                }}
              />
              
              {/* Slider Dots */}
              {product.sliderImages && product.sliderImages.length > 1 && (
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: 1, 
                  mt: 2 
                }}>
                  {product.sliderImages.map((_, index) => (
                    <Box
                      key={index}
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: currentSliderIndex === index ? '#1976d2' : '#ddd',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onClick={() => setCurrentSliderIndex(index)}
                    />
                  ))}
                </Box>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h4" color="primary" fontWeight="bold" gutterBottom>
                ${product.price}
              </Typography>
              {discount > 0 && (
                <Typography variant="body1" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                  ${product.originalPrice}
                </Typography>
              )}
            </Box>

            <Typography variant="body1" paragraph>
              {product.description}
            </Typography>

            <Box sx={{ mb: 2 }}>
              <Rating value={product.rating} precision={0.1} readOnly />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({product.reviews} reviews)
              </Typography>
            </Box>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Color: {product.colors[selectedColor]?.name}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {product.colors.map((color, index) => (
                    <Box
                      key={index}
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        border: selectedColor === index ? '3px solid #1976d2' : '2px solid #ddd',
                        cursor: 'pointer',
                        overflow: 'hidden',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          borderColor: '#1976d2',
                          transform: 'scale(1.1)'
                        }
                      }}
                      onClick={() => setSelectedColor(index)}
                      title={color.name}
                    >
                      <img
                        src={color.image}
                        alt={color.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {/* Storage Selection */}
            {product.storage && product.storage.length > 0 && product.storage[0] !== 'N/A' && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Storage: {product.storage[selectedStorage]}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {product.storage.map((storage, index) => (
                    <Chip
                      key={index}
                      label={storage}
                      onClick={() => setSelectedStorage(index)}
                      color={selectedStorage === index ? 'primary' : 'default'}
                      variant={selectedStorage === index ? 'filled' : 'outlined'}
                      sx={{ cursor: 'pointer' }}
                    />
                  ))}
                </Box>
              </Box>
            )}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Key Features:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {product.features.map((feature, index) => (
                    <Chip
                      key={index}
                      label={feature}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            )}

            {/* Quantity */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Quantity:
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Remove />
                </IconButton>
                <Typography sx={{ minWidth: 40, textAlign: 'center' }}>
                  {quantity}
                </Typography>
                <IconButton onClick={() => setQuantity(quantity + 1)}>
                  <Add />
                </IconButton>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="contained"
                fullWidth
                size="large"
                disabled={!product.inStock}
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                startIcon={<Add />}
              >
                Add to Cart
              </Button>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  );
};

// Main App Component
function App() {
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductDialog, setShowProductDialog] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    joinDate: '',
    totalOrders: 0,
    totalSpent: 0,
    username: '',
    dateOfBirth: '',
    gender: '',
    preferences: {
      emailNotifications: true,
      smsNotifications: true,
      marketingEmails: false,
      newsletter: true
    }
  });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product, quantity) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setSnackbarMessage(`${product.name} added to cart!`);
    setShowSnackbar(true);
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const handleRemoveItem = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const handleCheckout = () => {
    setCurrentPage('checkout');
  };

  const handleCompleteOrder = () => {
    setCart([]);
    setCurrentPage('home');
    setSnackbarMessage('Order completed successfully!');
    setShowSnackbar(true);
  };

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    setSnackbarMessage('Successfully logged in!');
    setShowSnackbar(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setSnackbarMessage('Successfully logged out!');
    setShowSnackbar(true);
    setCurrentPage('home');
  };

  const handleProfileClick = () => {
    if (isLoggedIn) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('login');
    }
  };

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setShowProductDialog(true);
  };

    const renderPage = () => {
    switch (currentPage) {
      case 'cart':
        return <CartPage 
          cart={cart} 
          onUpdateQuantity={handleUpdateQuantity} 
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
          onNavigate={setCurrentPage}
        />;
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentPage} onLogout={handleLogout} user={user} setUser={setUser} />;

      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={setCurrentPage} />;
      case 'checkout':
        return <CheckoutPage cart={cart} onCompleteOrder={handleCompleteOrder} onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'faq':
        return <FAQPage />;
      case 'blog':
        return <BlogPage />;
      default:
        return <HomePage onAddToCart={handleAddToCart} onViewDetails={handleViewDetails} isLoggedIn={isLoggedIn} user={user} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                     <Header 
             cartCount={cartCount} 
             onMenuClick={() => setDrawerOpen(true)}
             onSearch={setSearchTerm}
             onCartClick={() => setCurrentPage('cart')}
             onProfileClick={handleProfileClick}
             isLoggedIn={isLoggedIn}
             currentPage={currentPage}
             onNavigate={setCurrentPage}
             user={user}
           />
          
          <Box component="main" sx={{ flexGrow: 1 }}>
            {renderPage()}
          </Box>
          
          <Footer onNavigate={setCurrentPage} />
        </Box>
        
        {/* Mobile Navigation Drawer */}
        <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          sx={{
            '& .MuiDrawer-paper': {
              width: 280,
              boxSizing: 'border-box',
            },
          }}
        >
          <Box sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ flexGrow: 1 }}>
                Menu
              </Typography>
              <IconButton onClick={() => setDrawerOpen(false)}>
                <Close />
              </IconButton>
            </Box>
            
            <List>
              <ListItem button onClick={() => { setCurrentPage('home'); setDrawerOpen(false); }}>
                <ListItemIcon><Home /></ListItemIcon>
                <ListItemText primary="Home" />
              </ListItem>
              <ListItem button onClick={() => { setCurrentPage('about'); setDrawerOpen(false); }}>
                <ListItemIcon><About /></ListItemIcon>
                <ListItemText primary="About" />
              </ListItem>
              <ListItem button onClick={() => { setCurrentPage('contact'); setDrawerOpen(false); }}>
                <ListItemIcon><Contact /></ListItemIcon>
                <ListItemText primary="Contact" />
              </ListItem>
              <ListItem button onClick={() => { setCurrentPage('blog'); setDrawerOpen(false); }}>
                <ListItemIcon><Blog /></ListItemIcon>
                <ListItemText primary="Blog" />
              </ListItem>
              {isLoggedIn ? (
                <ListItem button onClick={() => { setCurrentPage('dashboard'); setDrawerOpen(false); }}>
                  <ListItemIcon><AccountCircle /></ListItemIcon>
                  <ListItemText primary={`Profile (${user.name})`} />
                </ListItem>
              ) : (
                <ListItem button onClick={() => { setCurrentPage('login'); setDrawerOpen(false); }}>
                  <ListItemIcon><Login /></ListItemIcon>
                  <ListItemText primary="Login" />
                </ListItem>
              )}
            </List>
          </Box>
        </Drawer>
      </Router>
      
      <Snackbar
        open={showSnackbar}
        autoHideDuration={3000}
        onClose={() => setShowSnackbar(false)}
        message={snackbarMessage}
      />
      
      {/* Product Details Dialog */}
      <ProductDetailsDialog
        product={selectedProduct}
        open={showProductDialog}
        onClose={() => setShowProductDialog(false)}
        onAddToCart={handleAddToCart}
      />
    </ThemeProvider>
  );
}

export default App;
