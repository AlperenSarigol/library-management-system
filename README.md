# Library Management System

A complete full-stack library management system built with React, Node.js, and MongoDB. This system allows users to browse and borrow books, manage library inventory, and handle reservations efficiently.

## 🌟 Features

### For Members
- User registration and authentication
- Browse and search books
- Borrow and return books
- Create and manage reservations
- View borrowing history
- Track fines and due dates
- Update profile information

### For Librarians
- View all borrowing records
- Track book inventory
- Monitor reservations
- Calculate and track fines
- Generate reports

### For Administrators
- Manage book catalog (Add, Edit, Delete)
- Manage user accounts
- View system statistics
- Assign user roles
- Full system control

## 📋 Prerequisites

- **Node.js** (v14+)
- **npm** or **yarn**
- **MongoDB** (local or Atlas)
- **Git**

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd library-management-system
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# MONGODB_URI=mongodb://localhost:27017/library-management
# JWT_SECRET=your-secret-key
# PORT=5000

# Start the server
npm run dev
```

Backend will run on `http://localhost:5000`

### 2.5 Seed Mock Data (Optional but Recommended)

To populate the database with 40 sample books:

```bash
# In the backend directory
npm run seed
```

This will add:
- **40 sample books** across 14 categories
- **170 total copies** with realistic metadata
- Books including classics, fiction, sci-fi, fantasy, and more

See [SEED_DATA.md](./backend/SEED_DATA.md) for complete list of seeded books.

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
library-management-system/
├── backend/                 # Express.js API server
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── middleware/         # Auth & error handling
│   └── server.js           # Main server file
├── frontend/               # React Vite application
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React Context (Auth)
│   │   ├── services/       # API client
│   │   └── App.jsx         # Main app
│   └── index.html          # HTML template
└── documentation/          # Project documentation
```

## 🔐 Default Test Accounts

After setup, you can create accounts to test the system:

### Create Admin User
```bash
# Through API or manually set role to 'admin' in database
```

### Create Librarian User
```bash
# Register and set role to 'librarian' in database
```

### Create Member User
```bash
# Register normally (default role is 'member')
```

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create book (Admin/Librarian)
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Borrowing
- `POST /api/borrowing/checkout` - Checkout book
- `POST /api/borrowing/checkin` - Return book
- `GET /api/borrowing/my-books` - Get my books

### Reservations
- `POST /api/reservations` - Create reservation
- `GET /api/reservations/my-reservations` - Get my reservations
- `PUT /api/reservations/:id/cancel` - Cancel reservation

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

For complete API documentation, see `documentation/PROJECT_DOCUMENTATION.md`

## 🎨 Technology Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **TailwindCSS** - Styling

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

## 📖 User Guides

### For Members
1. Register with your email
2. Login to access the catalog
3. Search and browse books
4. Click "Borrow" to checkout a book (limit: 14 days)
5. Go to Dashboard → My Books to return books
6. Create reservations for unavailable books

### For Librarians
1. Login with librarian credentials
2. Access Librarian Panel
3. View borrowing records and reservations
4. Monitor inventory
5. Track overdue books and fines

### For Administrators
1. Login with admin credentials
2. Access Admin Panel
3. Manage books (add, edit, delete)
4. Manage user accounts
5. Assign roles to users

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify connection string format

### Port Already in Use
```bash
# Change PORT in .env or kill process
lsof -i :5000  # Find process
kill -9 <PID>  # Kill process
```

### Frontend Can't Connect to Backend
- Verify backend is running on port 5000
- Check proxy settings in vite.config.js
- Clear browser cache and cookies

### JWT Token Expired
- Login again to get a new token
- Token expires after 7 days

## 📊 Database Collections

### Users
- Stores user accounts with encrypted passwords
- Roles: member, librarian, admin

### Books
- Library inventory
- Tracks quantity and available copies

### BorrowRecords
- Checkout/checkin history
- Tracks due dates and fines

### Reservations
- Book reservations
- Tracks pending, fulfilled, and cancelled reservations

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control (RBAC)
- Input validation and sanitization
- CORS configuration

## 📈 Performance Features

- Pagination for large datasets
- Indexed database queries
- Stateless authentication
- Modular React components
- Optimized search and filter

## 🚦 Build & Deploy

### Build Frontend
```bash
cd frontend
npm run build
```

Generates optimized build in `dist/` folder.

### Environment Variables

**Backend (.env)**
```
MONGODB_URI=mongodb://localhost:27017/library-management
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
NODE_ENV=development
```

**Frontend**
- Automatically configured in vite.config.js
- Proxy: http://localhost:5000

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Create a feature branch
2. Make your changes
3. Commit with clear messages
4. Push to the branch
5. Create a pull request

## 📝 License

This project is open source and available under the MIT License.

## 📞 Support

For issues, questions, or feature requests, please open an issue in the repository.

## 📚 Additional Resources

- [Complete Documentation](./documentation/PROJECT_DOCUMENTATION.md)
- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Mongoose Docs](https://mongoosejs.com/)

## 🎯 Version

**Current Version**: 1.0.0

### What's Included
- Core library management system
- User authentication and authorization
- Book management and search
- Borrowing and reservation system
- Admin and librarian panels
- Complete documentation

Started: February 2025

---

**Happy Learning! 📚**
