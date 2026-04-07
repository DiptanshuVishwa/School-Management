const express = require('express');
const cors = require('cors');
require('dotenv').config();

const schoolRoutes = require('./routes/schoolRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON payloads

// Mount Routes
app.use('/api', schoolRoutes);

// Root Endpoint
app.get('/', (req, res) => {
    res.send('School Management API is running...');
});

// Basic Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something broke!'
    });
});

module.exports = app;
