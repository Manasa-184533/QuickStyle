const express = require('express');
const cors = require('cors');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const multer = require('multer');
const dotenv = require('dotenv');
dotenv.config();
const { uploadFileToSupabase } = require('./supabase');

const app = express();
const port = process.env.PORT || 3001;
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json()); // For parsing application/json
app.use(express.static(path.join(__dirname, '..', 'frontend', 'public'))); // Serve static files from the frontend directory

// File upload middleware (memory storage)
const upload = multer({ storage: multer.memoryStorage() });

// Get all products
app.get('/api/products', async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            include: {
                category: true
            }
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Get a single product by ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await prisma.product.findUnique({
            where: { id: req.params.id },
            include: {
                category: true
            }
        });
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ error: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch product' });
    }
});

// Get featured products
app.get('/api/products/featured', async (req, res) => {
    try {
        const featuredProducts = await prisma.product.findMany({
            where: { featured: true },
            include: {
                category: true
            }
        });
        res.json(featuredProducts);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch featured products' });
    }
});

// Get best-selling products
app.get('/api/products/best-selling', async (req, res) => {
    try {
        const bestSellingProducts = await prisma.product.findMany({
            where: { bestSelling: true },
            include: {
                category: true
            }
        });
        res.json(bestSellingProducts);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch best-selling products' });
    }
});

// Checkout process
app.post('/api/checkout', async (req, res) => {
    const { cartItems, shippingInfo, paymentInfo, userId } = req.body;

    if (!cartItems || cartItems.length === 0) {
        return res.status(400).json({ message: 'Cart is empty.' });
    }

    try {
        // Calculate total
        const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // Create order with order items
        const order = await prisma.order.create({
            data: {
                userId: userId || 'guest-user', // For now, using a default user
                total: total,
                shippingInfo: shippingInfo,
                paymentInfo: paymentInfo,
                orderItems: {
                    create: cartItems.map(item => ({
                        productId: item.id,
                        quantity: item.quantity,
                        price: item.price,
                        size: item.size || null,
                        color: item.color || null
                    }))
                }
            },
            include: {
                orderItems: {
                    include: {
                        product: true
                    }
                }
            }
        });

        res.status(200).json({ 
            message: 'Order placed successfully!', 
            orderId: order.id,
            order: order
        });
    } catch (error) {
        console.error('Checkout error:', error);
        res.status(500).json({ error: 'Failed to process order' });
    }
});

// Image upload to Supabase Storage
app.post('/api/images', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        
        const originalName = req.file.originalname || `upload-${Date.now()}`;
        const safeName = originalName.replace(/[^a-zA-Z0-9._-]/g, '_');
        const fileName = `${Date.now()}-${safeName}`;
        
        const result = await uploadFileToSupabase({
            file: req.file.buffer,
            fileName: fileName,
            bucketName: 'products'
        });
        
        res.status(201).json({
            message: 'Uploaded to Supabase',
            url: result.url,
            path: result.path,
            bucket: result.bucket,
            contentType: req.file.mimetype,
            size: req.file.size,
        });
    } catch (error) {
        console.error('Supabase upload error:', error);
        res.status(500).json({ error: 'Failed to upload image: ' + error.message });
    }
});

app.listen(port, () => {
  console.log(`🚀 Quickstyle backend (API) listening at http://localhost:${port}`);
  console.log(`📡 API endpoints available at http://localhost:${port}/api/products`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('Shutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});
