import React, { useState, useEffect } from 'react';
import { booksAPI, borrowingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const BookCatalog = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState('');
  const { user } = useAuth();

  const fetchBooks = async (pageNum = 1) => {
    try {
      setLoading(true);
      setError('');
      const response = await booksAPI.getBooks({
        search,
        category,
        page: pageNum,
        limit: 12,
      });
      setBooks(response.data.books);
      setTotalPages(response.data.totalPages);
      setPage(pageNum);
    } catch (err) {
      setError('Failed to fetch books');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks(1);
  }, [search, category]);

  const handleCheckout = async (bookId) => {
    if (!user) {
      setError('Please login to borrow books');
      return;
    }

    try {
      await borrowingAPI.checkoutBook(bookId);
      setCheckoutSuccess('Book borrowed successfully!');
      setTimeout(() => setCheckoutSuccess(''), 3000);
      fetchBooks(page);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to borrow book');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Book Catalog</h1>

        {error && (
          <div className="rounded-md bg-red-50 p-4 mb-6">
            <p className="text-sm font-medium text-red-800">{error}</p>
          </div>
        )}

        {checkoutSuccess && (
          <div className="rounded-md bg-green-50 p-4 mb-6">
            <p className="text-sm font-medium text-green-800">{checkoutSuccess}</p>
          </div>
        )}

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search books, authors, ISBN..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <input
                type="text"
                placeholder="e.g., Fiction, Science..."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearch('');
                  setCategory('');
                  fetchBooks(1);
                }}
                className="w-full bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-lg text-gray-600">Loading books...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {books.map((book) => (
                <div key={book._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-48 flex items-center justify-center text-white text-6xl">
                    📖
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-900 truncate">{book.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{book.author}</p>
                    <p className="text-xs text-gray-500 mb-3">{book.category}</p>
                    <p className="text-sm mb-2">
                      <span className={`font-medium ${book.available > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {book.available > 0 ? `${book.available} Available` : 'Not Available'}
                      </span>
                    </p>
                    <button
                      onClick={() => setSelectedBook(book)}
                      className="w-full bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 mb-2"
                    >
                      View Details
                    </button>
                    {user?.role === 'member' && book.available > 0 && (
                      <button
                        onClick={() => handleCheckout(book._id)}
                        className="w-full bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                      >
                        Borrow
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mb-8">
                <button
                  onClick={() => fetchBooks(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 hover:bg-gray-50"
                >
                  Previous
                </button>
                <span className="px-4 py-2">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => fetchBooks(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Book Detail Modal */}
      {selectedBook && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
          onClick={() => setSelectedBook(null)}
        >
          <div className="bg-white rounded-lg max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold">{selectedBook.title}</h2>
              <button
                onClick={() => setSelectedBook(null)}
                className="text-2xl font-bold text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <p className="text-gray-600 mb-2">
              <strong>Author:</strong> {selectedBook.author}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Category:</strong> {selectedBook.category}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>ISBN:</strong> {selectedBook.isbn || 'N/A'}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Publisher:</strong> {selectedBook.publisher || 'N/A'}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Available:</strong> {selectedBook.available} of {selectedBook.quantity}
            </p>
            <p className="text-gray-600 mb-4">
              <strong>Location:</strong> {selectedBook.location}
            </p>
            {selectedBook.description && (
              <p className="text-gray-700 mb-4">{selectedBook.description}</p>
            )}
            <div className="flex gap-4">
              {user?.role === 'member' && selectedBook.available > 0 && (
                <button
                  onClick={() => {
                    handleCheckout(selectedBook._id);
                    setSelectedBook(null);
                  }}
                  className="flex-1 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                  Borrow Book
                </button>
              )}
              <button
                onClick={() => setSelectedBook(null)}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookCatalog;
