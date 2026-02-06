import React, { useState, useEffect } from 'react';
import { booksAPI, usersAPI } from '../services/api';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('books');
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAddBook, setShowAddBook] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    description: '',
    publisher: '',
    quantity: 1,
    location: 'General Shelf',
  });

  useEffect(() => {
    if (activeTab === 'books') {
      fetchBooks();
    } else {
      fetchUsers();
    }
  }, [activeTab]);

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

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await usersAPI.getAllUsers({ limit: 100 });
      setUsers(response.data.users);
    } catch (err) {
      setError('Failed to fetch users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await booksAPI.updateBook(editingBook._id, newBook);
        alert('Book updated successfully!');
      } else {
        await booksAPI.createBook(newBook);
        alert('Book added successfully!');
      }
      setNewBook({
        title: '',
        author: '',
        isbn: '',
        category: '',
        description: '',
        publisher: '',
        quantity: 1,
        location: 'General Shelf',
      });
      setEditingBook(null);
      setShowAddBook(false);
      fetchBooks();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save book');
    }
  };

  const handleEditBook = (book) => {
    setNewBook(book);
    setEditingBook(book);
    setShowAddBook(true);
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await booksAPI.deleteBook(bookId);
        alert('Book deleted successfully!');
        fetchBooks();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete book');
      }
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await usersAPI.deleteUser(userId);
        alert('User deleted successfully!');
        fetchUsers();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete user');
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBook((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) : value,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Admin Panel</h1>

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
              Manage Books
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`pb-4 font-medium text-lg border-b-2 ${
                activeTab === 'users'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Manage Users
            </button>
          </div>
        </div>

        {/* Books Tab */}
        {activeTab === 'books' && (
          <div>
            <button
              onClick={() => {
                setShowAddBook(!showAddBook);
                setEditingBook(null);
                setNewBook({
                  title: '',
                  author: '',
                  isbn: '',
                  category: '',
                  description: '',
                  publisher: '',
                  quantity: 1,
                  location: 'General Shelf',
                });
              }}
              className="mb-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {showAddBook ? 'Cancel' : '+ Add New Book'}
            </button>

            {showAddBook && (
              <div className="bg-white rounded-lg shadow p-6 mb-8">
                <h2 className="text-xl font-bold mb-6">{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
                <form onSubmit={handleAddBook} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="title"
                      placeholder="Title"
                      value={newBook.title}
                      onChange={handleInputChange}
                      required
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      name="author"
                      placeholder="Author"
                      value={newBook.author}
                      onChange={handleInputChange}
                      required
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      name="isbn"
                      placeholder="ISBN"
                      value={newBook.isbn}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      name="category"
                      placeholder="Category"
                      value={newBook.category}
                      onChange={handleInputChange}
                      required
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      name="publisher"
                      placeholder="Publisher"
                      value={newBook.publisher}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      name="quantity"
                      placeholder="Quantity"
                      value={newBook.quantity}
                      onChange={handleInputChange}
                      required
                      min="1"
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      name="location"
                      placeholder="Location"
                      value={newBook.location}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
                    />
                  </div>
                  <textarea
                    name="description"
                    placeholder="Description"
                    value={newBook.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    {editingBook ? 'Update Book' : 'Add Book'}
                  </button>
                </form>
              </div>
            )}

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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Qty</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Available</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {books.map((book) => (
                      <tr key={book._id}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{book.title}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{book.author}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{book.category}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{book.quantity}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{book.available}</td>
                        <td className="px-6 py-4 text-sm space-x-2">
                          <button
                            onClick={() => handleEditBook(book)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteBook(book._id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            {loading ? (
              <p className="text-center text-gray-600">Loading...</p>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            user.role === 'admin' ? 'bg-red-100 text-red-800' :
                            user.role === 'librarian' ? 'bg-blue-100 text-blue-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{user.phone || '-'}</td>
                        <td className="px-6 py-4 text-sm">
                          <button
                            onClick={() => handleDeleteUser(user._id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            Delete
                          </button>
                        </td>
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

export default AdminPanel;
