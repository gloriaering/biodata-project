// Import package
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Inisialisasi express
const app = express();

// Middleware
app.use(cors()); // Biar bisa diakses dari React frontend
app.use(express.json()); // Supaya bisa membaca body JSON

// Route untuk Biodata
const biodataRoutes = require('./routes/biodata');
app.use('/api/biodata', biodataRoutes); // Semua request ke /api/biodata akan ke file itu

// Koneksi ke MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/biodata-app', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB Connected');
  // Jalankan server di port 5000
  app.listen(5000, () => {
    console.log('🚀 Server running on http://localhost:5000');
  });
})
.catch((error) => {
  console.error('❌ MongoDB connection failed:', error);
});
