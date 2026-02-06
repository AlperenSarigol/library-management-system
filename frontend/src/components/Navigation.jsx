import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navigation = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold">
            📚 Library System
          </Link>

          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-6">
              {user?.role === 'admin' && (
                <Link to="/admin" className="hover:text-blue-200">
                  Admin Panel
                </Link>
              )}
              {user?.role === 'librarian' && (
                <Link to="/librarian" className="hover:text-blue-200">
                  Librarian Panel
                </Link>
              )}
              {user?.role === 'member' && (
                <>
                  <Link to="/" className="hover:text-blue-200">
                    Books
                  </Link>
                  <Link to="/dashboard" className="hover:text-blue-200">
                    Dashboard
                  </Link>
                </>
              )}

              <div className="relative group">
                <button className="hover:text-blue-200 flex items-center">
                  👤 {user?.name}
                </button>
                <div className="hidden group-hover:block absolute right-0 w-48 bg-white text-gray-800 rounded shadow-lg">
                  <Link to="/profile" className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          )}

          {!isAuthenticated && (
            <div className="hidden md:flex space-x-4">
              <Link to="/login" className="hover:text-blue-200">
                Login
              </Link>
              <Link to="/register" className="bg-blue-800 px-4 py-2 rounded hover:bg-blue-700">
                Register
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden hover:text-blue-200"
          >
            ☰
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <Link to="/admin" className="block hover:text-blue-200 py-2">
                    Admin Panel
                  </Link>
                )}
                {user?.role === 'librarian' && (
                  <Link to="/librarian" className="block hover:text-blue-200 py-2">
                    Librarian Panel
                  </Link>
                )}
                {user?.role === 'member' && (
                  <>
                    <Link to="/" className="block hover:text-blue-200 py-2">
                      Books
                    </Link>
                    <Link to="/dashboard" className="block hover:text-blue-200 py-2">
                      Dashboard
                    </Link>
                  </>
                )}
                <Link to="/profile" className="block hover:text-blue-200 py-2">
                  Profile
                </Link>
                <button onClick={handleLogout} className="block w-full text-left hover:text-blue-200 py-2">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block hover:text-blue-200 py-2">
                  Login
                </Link>
                <Link to="/register" className="block hover:text-blue-200 py-2">
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
