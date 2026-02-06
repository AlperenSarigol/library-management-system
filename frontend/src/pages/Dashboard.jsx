import React, { useState, useEffect } from 'react';
import { borrowingAPI, reservationAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [myBooks, setMyBooks] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('books');
  const { user } = useAuth();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      const [booksRes, reservationsRes] = await Promise.all([
        borrowingAPI.getMyBooks(),
        reservationAPI.getMyReservations(),
      ]);
      setMyBooks(booksRes.data);
      setReservations(reservationsRes.data);
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReturnBook = async (borrowRecordId) => {
    try {
      await borrowingAPI.checkinBook(borrowRecordId);
      fetchData();
      alert('Book returned successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to return book');
    }
  };

  const handleCancelReservation = async (reservationId) => {
    try {
      await reservationAPI.cancelReservation(reservationId);
      fetchData();
      alert('Reservation cancelled successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel reservation');
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  const daysRemaining = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const days = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Dashboard</h1>

        {error && (
          <div className="rounded-md bg-red-50 p-4 mb-6">
            <p className="text-sm font-medium text-red-800">{error}</p>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-8 border-b border-gray-200">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('books')}
              className={`pb-4 font-medium text-lg border-b-2 ${
                activeTab === 'books'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              My Books ({myBooks.length})
            </button>
            <button
              onClick={() => setActiveTab('reservations')}
              className={`pb-4 font-medium text-lg border-b-2 ${
                activeTab === 'reservations'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Reservations ({reservations.length})
            </button>
          </div>
        </div>

        {/* My Books Tab */}
        {activeTab === 'books' && (
          <div>
            {loading ? (
              <p className="text-center text-gray-600">Loading...</p>
            ) : myBooks.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600 mb-4">You haven't borrowed any books yet.</p>
                <a href="/" className="text-blue-600 hover:text-blue-700">
                  Browse our catalog
                </a>
              </div>
            ) : (
              <div className="space-y-4">
                {myBooks.map((record) => (
                  <div key={record._id} className="bg-white rounded-lg shadow p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{record.bookId?.title}</h3>
                        <p className="text-gray-600">{record.bookId?.author}</p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded text-sm font-medium ${
                          isOverdue(record.dueDate)
                            ? 'bg-red-100 text-red-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {isOverdue(record.dueDate) ? 'OVERDUE' : `${daysRemaining(record.dueDate)} days left`}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-gray-600">Borrowed</p>
                        <p className="font-medium">{new Date(record.borrowDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Due Date</p>
                        <p className={`font-medium ${isOverdue(record.dueDate) ? 'text-red-600' : ''}`}>
                          {new Date(record.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Category</p>
                        <p className="font-medium">{record.bookId?.category}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Fine</p>
                        <p className={`font-medium ${record.fine > 0 ? 'text-red-600' : ''}`}>
                          {record.fine > 0 ? `₹${record.fine}` : 'No fine'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleReturnBook(record._id)}
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                      Return Book
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Reservations Tab */}
        {activeTab === 'reservations' && (
          <div>
            {loading ? (
              <p className="text-center text-gray-600">Loading...</p>
            ) : reservations.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-600">You have no reservations.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reservations.map((reservation) => (
                  <div key={reservation._id} className="bg-white rounded-lg shadow p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{reservation.bookId?.title}</h3>
                        <p className="text-gray-600">{reservation.bookId?.author}</p>
                      </div>
                      <span className="px-3 py-1 rounded text-sm font-medium bg-blue-100 text-blue-800">
                        {reservation.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-gray-600">Reserved</p>
                        <p className="font-medium">
                          {new Date(reservation.reservationDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Expires</p>
                        <p className="font-medium">{new Date(reservation.expiryDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Category</p>
                        <p className="font-medium">{reservation.bookId?.category}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Availability</p>
                        <p className="font-medium">{reservation.bookId?.available} available</p>
                      </div>
                    </div>
                    {reservation.status === 'pending' && (
                      <button
                        onClick={() => handleCancelReservation(reservation._id)}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                      >
                        Cancel Reservation
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
