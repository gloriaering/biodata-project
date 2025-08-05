const mongoose = require('mongoose');

const BiodataSchema = new mongoose.Schema({
  nama: {
    type: String,
    required: true,
  },
  ig: {
    type: String,
    required: true,
  },
  foto: {
    type: String, // URL gambar
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Biodata', BiodataSchema);
