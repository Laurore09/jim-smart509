const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const repairRoutes = require('./routes/repairs');
const paymentRoutes = require('./routes/payments');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', require('express').static('uploads'));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/repairs', repairRoutes);
app.use('/api/payments', paymentRoutes);

app.get('/', (req, res) => res.json({ status: 'ok' }));

module.exports = app;
