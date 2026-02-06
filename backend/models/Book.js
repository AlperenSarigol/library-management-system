const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  author: {
    type: String,
    required: true,
    trim: true,
  },
  isbn: {
    type: String,
    unique: true,
    sparse: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  publisher: {
    type: String,
    default: '',
  },
  publicationDate: {
    type: Date,
    default: null,
  },
  quantity: {
    type: Number,
    required: true,
    default: 1,
    min: 0,
  },
  available: {
    type: Number,
    required: true,
    default: 1,
    min: 0,
  },
  location: {
    type: String,
    default: 'General Shelf',
  },
  coverImage: {
    type: String,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Book', bookSchema);
