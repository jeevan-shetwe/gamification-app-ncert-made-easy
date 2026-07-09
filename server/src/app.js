const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes');

const app = express();

const path = require('path');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API Routes
app.use('/api', apiRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: 'API Route Not Found' });
});

module.exports = app;
