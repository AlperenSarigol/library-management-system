const express = require('express');
const BorrowRecord = require('../models/BorrowRecord');
const Book = require('../models/Book');
const User = require('../models/User');
const { authenticateToken, authorize } = require('../middleware/auth');

const router = express.Router();

// Checkout book (Member)
router.post('/checkout', authenticateToken, authorize('member'), async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id;

    if (!bookId) {
      return res.status(400).json({ message: 'Book ID is required' });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.available <= 0) {
      return res.status(400).json({ message: 'Book is not available for checkout' });
    }

    // Check if user already has this book
    const existingBorrow = await BorrowRecord.findOne({
      userId,
      bookId,
      status: 'active',
    });

    if (existingBorrow) {
      return res.status(400).json({ message: 'You already have this book checked out' });
    }

    // Set due date to 14 days from now
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const borrowRecord = new BorrowRecord({
      userId,
      bookId,
      dueDate,
    });

    await borrowRecord.save();

    // Decrease available count
    book.available -= 1;
    await book.save();

    res.status(201).json({
      message: 'Book checked out successfully',
      borrowRecord: await borrowRecord.populate('bookId userId'),
    });
  } catch (error) {
    res.status(500).json({ message: 'Checkout failed', error: error.message });
  }
});

// Checkin book (Member)
router.post('/checkin', authenticateToken, authorize('member'), async (req, res) => {
  try {
    const { borrowRecordId } = req.body;
    const userId = req.user.id;

    if (!borrowRecordId) {
      return res.status(400).json({ message: 'Borrow Record ID is required' });
    }

    const borrowRecord = await BorrowRecord.findById(borrowRecordId);
    if (!borrowRecord) {
      return res.status(404).json({ message: 'Borrow record not found' });
    }

    if (borrowRecord.userId.toString() !== userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    if (borrowRecord.status === 'returned') {
      return res.status(400).json({ message: 'Book already returned' });
    }

    // Calculate fine if overdue
    const today = new Date();
    let fine = 0;

    if (today > borrowRecord.dueDate) {
      const daysOverdue = Math.floor((today - borrowRecord.dueDate) / (1000 * 60 * 60 * 24));
      fine = daysOverdue * 5; // 5 rupees per day
    }

    borrowRecord.returnDate = today;
    borrowRecord.status = 'returned';
    borrowRecord.fine = fine;
    await borrowRecord.save();

    // Increase available count
    const book = await Book.findById(borrowRecord.bookId);
    book.available += 1;
    await book.save();

    res.json({
      message: 'Book returned successfully',
      borrowRecord: await borrowRecord.populate('bookId userId'),
      fine,
    });
  } catch (error) {
    res.status(500).json({ message: 'Checkin failed', error: error.message });
  }
});

// Get my books (Member)
router.get('/my-books', authenticateToken, authorize('member'), async (req, res) => {
  try {
    const userId = req.user.id;
    const borrowRecords = await BorrowRecord.find({ userId, status: 'active' }).populate('bookId');

    res.json(borrowRecords);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch books', error: error.message });
  }
});

// Get all borrowing records (Librarian/Admin)
router.get('/', authenticateToken, authorize('librarian', 'admin'), async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;
    const borrowRecords = await BorrowRecord.find(query)
      .populate('userId')
      .populate('bookId')
      .limit(limit * 1)
      .skip(skip)
      .exec();

    const count = await BorrowRecord.countDocuments(query);

    res.json({
      borrowRecords,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch records', error: error.message });
  }
});

module.exports = router;
