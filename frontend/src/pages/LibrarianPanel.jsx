import React, { useState, useEffect } from 'react';
import { borrowingAPI, reservationAPI, booksAPI } from '../services/api';

const LibrarianPanel = () => {
  const [activeTab, setActiveTab] = useState('borrowing');
  const [borrowRecords, setBorrowRecords] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (activeTab === 'borrowing') {
      fetchBorrowRecords();
    } else if (activeTab === 'reservations') {
      fetchReservations();
    } else {
      fetchBooks();
    }
  }, [activeTab, filterStatus]);

  const fetchBorrowRecords = async () => {
    try {
      setLoading(true);
      setError('');
      const params = filterStatus === 'all' ? { limit: 100 } : { status: filterStatus, limit: 100 };
      const response = await borrowingAPI.getAllBorrowRecords(params);
      setBorrowRecords(response.data.borrowRecords);
    } catch (err) {
      setError('Failed to fetch borrow records');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReservations = async () => {
    try {
      setLoading(true);
      setError('');
      const params = filterStatus === 'all' ? { limit: 100 } : { status: filterStatus, limit: 100 };
      const response = await reservationAPI.getAllReservations(params);
      setReservations(response.data.reservations);
    } catch (err) {
      setError('Failed to fetch reservations');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await booksAPI.getBooks({ limit: 100 });
      setBooks(response.data.books);
    } catch (err) {
      setError('Failed to fetch books');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && new Date() > new Date(dueDate);
  };

  const calculateFine = (dueDate, returnDate) => {
    const due = new Date(dueDate);
    const returned = returnDate ? new Date(returnDate) : new Date();

    if (returned > due) {
      const daysOverdue = Math.floor((returned - due) / (1000 * 60 * 60 * 24));
      return daysOverdue * 5; // 5 rupees per day
    }
    return 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Librarian Panel</h1>

        {error && (
          <div className="rounded-md bg-red-50 p-4 mb-6">
            <p className="text-sm font-medium text-red-800">{error}</p>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-8 border-b border-gray-200">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('borrowing')}
              className={`pb-4 font-medium text-lg border-b-2 ${
                activeTab === 'borrowing'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Borrowing Records
            </button>
            <button
              onClick={() => setActiveTab('reservations')}
              className={`pb-4 font-medium text-lg border-b-2 ${
                activeTab === 'reservations'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Reservations
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`pb-4 font-medium text-lg border-b-2 ${
                activeTab === 'inventory'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Inventory
            </button>
          </div>
        </div>

        {/* Borrowing Records Tab */}
        {activeTab === 'borrowing' && (
          <div>
            <div className="mb-6 flex gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
              >
                <option value="all">All Records</option>
                <option value="active">Active</option>
                <option value="returned">Returned</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>

            {loading ? (
              <p className="text-center text-gray-600">Loading...</p>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Member</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Borrowed</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fine</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {borrowRecords.map((record) => (
                      <tr key={record._id}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {record.userId?.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {record.bookId?.title}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(record.borrowDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(record.dueDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            record.status === 'active' && isOverdue(record.dueDate)
                              ? 'bg-red-100 text-red-800'
                              : record.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {record.status === 'active' && isOverdue(record.dueDate) ? 'OVERDUE' : record.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium">
                          ₹{calculateFine(record.dueDate, record.returnDate)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Reservations Tab */}
        {activeTab === 'reservations' && (
          <div>
            <div className="mb-6 flex gap-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
              >
                <option value="all">All Reservations</option>
                <option value="pending">Pending</option>
                <option value="fulfilled">Fulfilled</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {loading ? (
              <p className="text-center text-gray-600">Loading...</p>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Member</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reserved</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expires</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {reservations.map((reservation) => (
                      <tr key={reservation._id}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {reservation.userId?.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {reservation.bookId?.title}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(reservation.reservationDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(reservation.expiryDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            reservation.status === 'pending'
                              ? 'bg-blue-100 text-blue-800'
                              : reservation.status === 'fulfilled'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {reservation.status.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <div>
            {loading ? (
              <p className="text-center text-gray-600">Loading...</p>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Author</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Available</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {books.map((book) => (
                      <tr key={book._id}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{book.title}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{book.author}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{book.category}</td>
                        <td className="px-6 py-4 text-sm font-medium">{book.quantity}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={book.available > 0 ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                            {book.available}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{book.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LibrarianPanel;
