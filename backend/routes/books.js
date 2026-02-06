const express = require('express');
const Book = require('../models/Book');
const { authenticateToken, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all books with search and filter
router.get('/', async (req, res) => {
  try {
    const { search, category, page = 1, limit = 10 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { isbn: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    const skip = (page - 1) * limit;
    const books = await Book.find(query)
      .limit(limit * 1)
      .skip(skip)
      .exec();

    const count = await Book.countDocuments(query);

    res.json({
      books,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch books', error: error.message });
  }
});

// Get single book
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch book', error: error.message });
  }
});

// Create book (Admin/Librarian)
router.post('/', authenticateToken, authorize('admin', 'librarian'), async (req, res) => {
  try {
    const { title, author, isbn, category, description, publisher, publicationDate, quantity, location } =
      req.body;

    if (!title || !author || !category || !quantity) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const book = new Book({
      title,
      author,
      isbn,
      category,
      description,
      publisher,
      publicationDate,
      quantity,
      available: quantity,
      location,
    });

    await book.save();
    res.status(201).json({ message: 'Book created successfully', book });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create book', error: error.message });
  }
});

// Update book (Admin/Librarian)
router.put('/:id', authenticateToken, authorize('admin', 'librarian'), async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({ message: 'Book updated successfully', book });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update book', error: error.message });
  }
});

// Delete book (Admin only)
router.delete('/:id', authenticateToken, authorize('admin'), async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete book', error: error.message });
  }
});

module.exports = router;
