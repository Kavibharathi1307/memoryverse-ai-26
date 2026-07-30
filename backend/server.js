const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// -------------------------------------------------------------------
// Middleware
// -------------------------------------------------------------------
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// -------------------------------------------------------------------
// API Routes
// -------------------------------------------------------------------
app.use('/api', apiRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'MemoryVerse AI Backend is running',
    version: '1.0.0',
  });
});

// -------------------------------------------------------------------
// Global error handler
// -------------------------------------------------------------------
app.use((err, req, res, _next) => {
  console.error('Error:', err.message);
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ success: false, message: 'File too large. Max 10MB allowed.' });
  }
  res.status(500).json({ success: false, message: err.message || 'Internal server error' });
});

// -------------------------------------------------------------------
// Start server (MongoDB is optional — graceful fallback to memory store)
// -------------------------------------------------------------------
const startServer = async () => {
  try {
    await connectDB();
  } catch {
    console.log('MongoDB unavailable — using in-memory store');
  }

  app.listen(PORT, () => {
    console.log(`MemoryVerse AI Backend running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  });
};

startServer();
