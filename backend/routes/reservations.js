const express = require('express');
const Reservation = require('../models/Reservation');
const Book = require('../models/Book');
const { authenticateToken, authorize } = require('../middleware/auth');

const router = express.Router();

// Create reservation (Member)
router.post('/', authenticateToken, authorize('member'), async (req, res) => {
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

    // Check for existing reservation
    const existingReservation = await Reservation.findOne({
      userId,
      bookId,
      status: 'pending',
    });

    if (existingReservation) {
      return res.status(400).json({ message: 'You already have a reservation for this book' });
    }

    // Set expiry date to 7 days from now
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);

    const reservation = new Reservation({
      userId,
      bookId,
      expiryDate,
    });

    await reservation.save();

    res.status(201).json({
      message: 'Reservation created successfully',
      reservation: await reservation.populate('bookId userId'),
    });
  } catch (error) {
    res.status(500).json({ message: 'Reservation failed', error: error.message });
  }
});

// Get my reservations (Member)
router.get('/my-reservations', authenticateToken, authorize('member'), async (req, res) => {
  try {
    const userId = req.user.id;
    const reservations = await Reservation.find({
      userId,
      status: { $in: ['pending', 'fulfilled'] },
    }).populate('bookId');

    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch reservations', error: error.message });
  }
});

// Cancel reservation (Member)
router.put('/:id/cancel', authenticateToken, authorize('member'), async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    if (reservation.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    if (reservation.status !== 'pending') {
      return res.status(400).json({ message: 'Cannot cancel this reservation' });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    res.json({ message: 'Reservation cancelled successfully', reservation });
  } catch (error) {
    res.status(500).json({ message: 'Failed to cancel reservation', error: error.message });
  }
});

// Get all reservations (Librarian/Admin)
router.get('/', authenticateToken, authorize('librarian', 'admin'), async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;
    const reservations = await Reservation.find(query)
      .populate('userId')
      .populate('bookId')
      .limit(limit * 1)
      .skip(skip)
      .exec();

    const count = await Reservation.countDocuments(query);

    res.json({
      reservations,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch reservations', error: error.message });
  }
});

module.exports = router;
