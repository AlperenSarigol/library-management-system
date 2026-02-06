# Library Management System - Complete Documentation

## Table of Contents
1. [Project Objective](#project-objective)
2. [Project Scope](#project-scope)
3. [System Requirements](#system-requirements)
4. [System Architecture](#system-architecture)
5. [Database Design](#database-design)
6. [API Endpoints](#api-endpoints)
7. [Use Cases](#use-cases)
8. [Class Diagram](#class-diagram)
9. [Database ER Diagram](#database-er-diagram)
10. [UI/UX Design](#uiux-design)
11. [Installation & Setup](#installation--setup)
12. [Running the Application](#running-the-application)
13. [Project Structure](#project-structure)
14. [API Testing Guide](#api-testing-guide)
15. [User Manual](#user-manual)
16. [Future Enhancements](#future-enhancements)

---

## Project Objective

### Primary Objectives
The Library Management System is designed to automate and streamline the operations of a library. The system aims to:

1. **Digitize Library Operations**: Replace manual book management and circulation processes with a digital system
2. **Improve User Experience**: Provide a user-friendly interface for patrons to browse, search, and borrow books
3. **Enhance Inventory Management**: Maintain accurate real-time tracking of book availability and inventory
4. **Implement Access Control**: Support role-based access with different levels of permissions (Member, Librarian, Admin)
5. **Automate Borrowing Process**: Streamline checkout and checkin operations with automatic fine calculation
6. **Enable Reservations**: Allow members to reserve books that are currently unavailable
7. **Generate Reports**: Provide librarians and admins with insights into borrowing patterns and inventory status

### Target Users
- **Members/Patrons**: Regular library users who borrow books
- **Librarians**: Library staff who manage day-to-day operations
- **Administrators**: System administrators who manage the entire system

---

## Project Scope

### Features Included (In Scope)

#### 1. User Management
- User registration and authentication
- Role-based access control (Member, Librarian, Admin)
- User profile management
- User account deletion (Admin only)

#### 2. Book Management
- Add, edit, and delete books (Librarian/Admin)
- Search books by title, author, or ISBN
- Filter books by category
- View book details including availability
- Track book inventory and location
- Pagination for book listings

#### 3. Borrowing System
- Members can borrow available books
- Automatic 14-day borrowing period
- Return books with automatic fine calculation
- Track borrowed books
- View borrowing history

#### 4. Reservation System
- Members can reserve unavailable books
- 7-day reservation expiry period
- Cancel reservations
- Automatic status updates (pending/fulfilled/cancelled)

#### 5. Fine Management
- Automatic fine calculation for overdue books (₹5 per day)
- Fine tracking and display
- Fine payment status

#### 6. Administrative Features
- Manage all books in the system
- Manage all user accounts
- View system statistics
- Access control and role assignment

#### 7. Librarian Features
- View all borrowing records
- View all reservations
- Monitor book inventory
- Track overdue books
- Generate reports

### Features Excluded (Out of Scope)
- Email/SMS notifications
- Payment gateway integration
- Mobile application
- Advanced analytics and reporting
- Barcode scanning system
- Integration with external services
- Multi-language support
- Two-factor authentication

---

## System Requirements

### A. Functional Requirements

#### FR1: Authentication & Authorization
- FR1.1: Users must register with email and password
- FR1.2: System must authenticate users using JWT tokens
- FR1.3: Different user roles (Member, Librarian, Admin) with specific permissions
- FR1.4: Session management with 7-day token expiry

#### FR2: Book Management
- FR2.1: Admin/Librarian can add new books with title, author, ISBN, category, description, publisher, quantity
- FR2.2: Admin/Librarian can update book information
- FR2.3: Admin can delete books from the system
- FR2.4: Users can search books by multiple criteria (title, author, ISBN)
- FR2.5: Users can filter books by category
- FR2.6: System must display real-time book availability

#### FR3: Borrowing Management
- FR3.1: Members can borrow available books (1 copy per checkout)
- FR3.2: System prevents borrowing of unavailable books
- FR3.3: System prevents duplicate checkouts (same user, same book)
- FR3.4: Borrowing period is automatically set to 14 days
- FR3.5: Members can return books before due date
- FR3.6: System automatically updates book availability on return

#### FR4: Fine Management
- FR4.1: System calculates fine for overdue books (₹5 per day)
- FR4.2: Fine is calculated only on return of overdue books
- FR4.3: System tracks fine payment status
- FR4.4: Fine information is displayed on member dashboard

#### FR5: Reservation System
- FR5.1: Members can reserve unavailable books
- FR5.2: System prevents duplicate reservations for same user and book
- FR5.3: Reservation expiry is set to 7 days from reservation date
- FR5.4: Members can cancel pending reservations
- FR5.5: System tracks reservation status (pending/fulfilled/cancelled)

#### FR6: User Management
- FR6.1: Members can view and edit their own profile
- FR6.2: Admins can view all user details
- FR6.3: Admins can change user roles
- FR6.4: Admins can delete user accounts
- FR6.5: System maintains user membership date

#### FR7: Reporting & Analytics
- FR7.1: Librarians can view all borrowing records
- FR7.2: Librarians can view all reservations
- FR7.3: Librarians can view complete book inventory
- FR7.4: Admins can access all system management features

### B. Non-Functional Requirements

#### NFR1: Performance
- **Response Time**: API responses must complete within 2 seconds
- **Search Performance**: Book search must return results within 1 second
- **Pagination**: Handle up to 10,000 books with pagination
- **Concurrent Users**: System must support minimum 100 concurrent users

#### NFR2: Security
- **Password Security**: Passwords must be hashed using bcrypt
- **Authentication**: JWT tokens for session management
- **Authorization**: Role-based access control (RBAC)
- **Data Protection**: HTTPS for all production communications
- **Input Validation**: All user inputs must be validated to prevent SQL injection and XSS
- **CORS**: Proper CORS configuration for frontend-backend communication

#### NFR3: Reliability
- **Uptime**: System should maintain 99% uptime
- **Data Integrity**: Database transactions ensure data consistency
- **Error Handling**: Graceful error handling with meaningful error messages
- **Recovery**: System must recover from failures without data loss

#### NFR4: Scalability
- **Database**: MongoDB is horizontally scalable
- **Backend**: Node.js/Express supports horizontal scaling
- **Frontend**: React application can be deployed on CDN for better performance
- **Load Balancing**: Support for load balancing in production

#### NFR5: Usability
- **UI/UX**: Intuitive and user-friendly interface
- **Response Time**: System should feel responsive (< 1 second)
- **Navigation**: Clear navigation structure
- **Accessibility**: Basic accessibility standards

#### NFR6: Maintainability
- **Code Quality**: Well-structured, commented code
- **Documentation**: Comprehensive documentation and user guides
- **Modularity**: Loosely coupled, highly cohesive components
- **Version Control**: Git-based version control

#### NFR7: Compatibility
- **Browser Support**: Chrome, Firefox, Safari, Edge (latest versions)
- **OS Support**: Windows, macOS, Linux
- **Database**: MongoDB 4.0+
- **Node.js**: Version 14+
- **React**: Version 18+

---

## System Architecture

### Technology Stack
```
Frontend:
- React 18 (UI framework)
- Vite (Build tool)
- React Router (Routing)
- Axios (HTTP client)
- TailwindCSS (Styling)

Backend:
- Node.js (Runtime)
- Express.js (Framework)
- MongoDB (Database)
- Mongoose (ODM)
- JWT (Authentication)
- Bcrypt (Password hashing)

Architecture Pattern: MVC (Model-View-Controller)
```

### System Components

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT TIER (Frontend)                   │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  React Application (Vite)                             │  │
│  │  - Authentication Pages (Login, Register)             │  │
│  │  - Book Catalog                                        │  │
│  │  - User Dashboard                                      │  │
│  │  - Member Profile                                      │  │
│  │  - Admin Panel                                         │  │
│  │  - Librarian Panel                                     │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                             ↓ (HTTP/REST)
┌─────────────────────────────────────────────────────────────┐
│                   APPLICATION TIER (Backend)                 │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Express.js Server                                    │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │ Routes                                          │  │  │
│  │  │ - /api/auth    (Authentication)                 │  │  │
│  │  │ - /api/books   (Book Management)                │  │  │
│  │  │ - /api/borrowing (Borrowing)                    │  │  │
│  │  │ - /api/reservations (Reservations)              │  │  │
│  │  │ - /api/users   (User Management)                │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │ Middleware                                      │  │  │
│  │  │ - Authentication (JWT verification)            │  │  │
│  │  │ - Authorization (Role-based)                    │  │  │
│  │  │ - Error Handler                                │  │  │
│  │  │ - Request Logger                               │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │ Controllers                                     │  │  │
│  │  │ - Business logic for each route                │  │  │
│  │  │ - Data validation                              │  │  │
│  │  │ - Response handling                            │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                             ↓ (Database queries)
┌─────────────────────────────────────────────────────────────┐
│                     DATA TIER (Database)                      │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  MongoDB                                              │  │
│  │  Collections:                                         │  │
│  │  - Users (user accounts & credentials)                │  │
│  │  - Books (library inventory)                          │  │
│  │  - BorrowRecords (checkout/checkin history)           │  │
│  │  - Reservations (book reservations)                   │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Database Design

### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  role: String enum ['member', 'librarian', 'admin'] (default: 'member'),
  phone: String,
  address: String,
  membershipDate: Date (default: Date.now),
  createdAt: Date (default: Date.now),
  updatedAt: Date
}
```

### Book Collection
```javascript
{
  _id: ObjectId,
  title: String (required),
  author: String (required),
  isbn: String (unique, sparse),
  category: String (required),
  description: String,
  publisher: String,
  publicationDate: Date,
  quantity: Number (required, min: 0),
  available: Number (required, min: 0),
  location: String (default: 'General Shelf'),
  coverImage: String,
  createdAt: Date (default: Date.now),
  updatedAt: Date
}
```

### BorrowRecord Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User', required),
  bookId: ObjectId (ref: 'Book', required),
  borrowDate: Date (default: Date.now),
  dueDate: Date (required),
  returnDate: Date,
  status: String enum ['active', 'returned', 'overdue'] (default: 'active'),
  fine: Number (default: 0),
  finePaid: Boolean (default: false),
  createdAt: Date (default: Date.now),
  updatedAt: Date
}
```

### Reservation Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User', required),
  bookId: ObjectId (ref: 'Book', required),
  reservationDate: Date (default: Date.now),
  expiryDate: Date (required),
  status: String enum ['pending', 'fulfilled', 'cancelled'] (default: 'pending'),
  notificationSent: Boolean (default: false),
  createdAt: Date (default: Date.now),
  updatedAt: Date
}
```

---

## API Endpoints

### Authentication Endpoints
```
POST   /api/auth/register          Register new user
POST   /api/auth/login             Login user
GET    /api/auth/me                Get current user (protected)
```

### Book Endpoints
```
GET    /api/books                  Get all books (with search/filter)
GET    /api/books/:id              Get single book
POST   /api/books                  Create book (Admin/Librarian)
PUT    /api/books/:id              Update book (Admin/Librarian)
DELETE /api/books/:id              Delete book (Admin)
```

### Borrowing Endpoints
```
POST   /api/borrowing/checkout     Checkout book (Member)
POST   /api/borrowing/checkin      Return book (Member)
GET    /api/borrowing/my-books     Get my borrowed books (Member)
GET    /api/borrowing              Get all borrow records (Librarian/Admin)
```

### Reservation Endpoints
```
POST   /api/reservations                Create reservation (Member)
GET    /api/reservations/my-reservations Get my reservations (Member)
PUT    /api/reservations/:id/cancel     Cancel reservation (Member)
GET    /api/reservations                Get all reservations (Librarian/Admin)
```

### User Endpoints
```
GET    /api/users                  Get all users (Admin)
GET    /api/users/:id              Get user by ID (Admin/Self)
PUT    /api/users/:id              Update user (Admin/Self)
DELETE /api/users/:id              Delete user (Admin)
```

---

## Use Cases

### Use Case 1: User Registration
**Actor**: Guest User
**Precondition**: User is not registered
**Main Flow**:
1. User clicks "Register" button
2. User enters name, email, and password
3. System validates input
4. System creates new user account with 'member' role
5. System generates JWT token
6. User is logged in and redirected to home page

**Postcondition**: User account is created and user is authenticated

---

### Use Case 2: Browse and Search Books
**Actor**: Member
**Precondition**: User is logged in
**Main Flow**:
1. User navigates to book catalog
2. System displays all books with pagination
3. User enters search term (optional)
4. User selects category filter (optional)
5. System returns filtered results
6. User can click on book to view details

**Postcondition**: List of books matching criteria is displayed

---

### Use Case 3: Borrow a Book
**Actor**: Member
**Precondition**: User is logged in, book is available
**Main Flow**:
1. Member views book details
2. Member clicks "Borrow" button
3. System checks if member already has this book
4. System checks book availability
5. System creates BorrowRecord with 14-day due date
6. System decreases available count
7. Success message is displayed

**Exception**: If book is unavailable or already borrowed, show error message

**Postcondition**: Book is checked out to member, available count is decreased

---

### Use Case 4: Return a Book
**Actor**: Member
**Precondition**: Member has borrowed a book
**Main Flow**:
1. Member views "My Books" in dashboard
2. Member clicks "Return Book" button
3. System calculates due date vs return date
4. If overdue: System calculates fine (₹5 per day)
5. System updates BorrowRecord status to 'returned'
6. System increases available count
7. Success message with fine amount (if any) is displayed

**Postcondition**: Book is returned, inventory updated, fine recorded if applicable

---

### Use Case 5: Reserve a Book
**Actor**: Member
**Precondition**: Member is logged in, book is unavailable
**Main Flow**:
1. Member views unavailable book
2. Member clicks "Reserve" button (if available)
3. System checks for existing reservation by same member
4. System creates Reservation with 7-day expiry
5. Success message is displayed

**Exception**: If member already has a pending reservation, show error

**Postcondition**: Reservation is created, member is notified

---

### Use Case 6: Manage Books (Admin/Librarian)
**Actor**: Admin/Librarian
**Precondition**: User has Admin/Librarian role
**Main Flow**:
1. User navigates to Admin/Librarian panel
2. User can add new book with all details
3. User can edit existing book information
4. User can delete books (Admin only)
5. System maintains inventory counts

**Postcondition**: Book catalog is updated

---

### Use Case 7: View Borrowing Records (Librarian)
**Actor**: Librarian
**Precondition**: User has Librarian role
**Main Flow**:
1. Librarian opens Librarian Panel
2. Librarian views "Borrowing Records" tab
3. Librarian can filter by status (active/returned/overdue)
4. System displays all records with member and book details
5. Librarian can calculate fine for overdue books

**Postcondition**: Borrowing records are displayed

---

### Use Case 8: Manage Users (Admin)
**Actor**: Admin
**Precondition**: User has Admin role
**Main Flow**:
1. Admin navigates to Admin Panel
2. Admin views list of all users
3. Admin can view user details
4. Admin can change user roles
5. Admin can delete user accounts

**Postcondition**: Users are managed

---

## Class Diagram

```
┌──────────────────────────────┐
│         User                 │
├──────────────────────────────┤
│ - _id: ObjectId              │
│ - name: string               │
│ - email: string              │
│ - password: string           │
│ - role: enum                 │
│ - phone: string              │
│ - address: string            │
│ - membershipDate: Date       │
├──────────────────────────────┤
│ + register()                 │
│ + login()                    │
│ + updateProfile()            │
│ + getProfile()               │
│ + logout()                   │
└──────────────────────────────┘
           │
           │ borrows
           │
           ↓
┌──────────────────────────────┐         ┌──────────────────────────────┐
│      BorrowRecord            │◄────────│         Book                 │
├──────────────────────────────┤         ├──────────────────────────────┤
│ - _id: ObjectId              │         │ - _id: ObjectId              │
│ - userId: ObjectId (FK)      │         │ - title: string              │
│ - bookId: ObjectId (FK)      │         │ - author: string             │
│ - borrowDate: Date           │         │ - isbn: string               │
│ - dueDate: Date              │         │ - category: string           │
│ - returnDate: Date           │         │ - description: string        │
│ - status: enum               │         │ - publisher: string          │
│ - fine: number               │         │ - quantity: number           │
│ - finePaid: boolean          │         │ - available: number          │
├──────────────────────────────┤         │ - location: string           │
│ + checkout()                 │         │ - coverImage: string         │
│ + checkin()                  │         ├──────────────────────────────┤
│ + calculateFine()            │         │ + addBook()                  │
│ + getStatus()                │         │ + updateBook()               │
│ + isOverdue()                │         │ + deleteBook()               │
└──────────────────────────────┘         │ + searchBooks()              │
                                         │ + getBookDetails()           │
                                         │ + updateAvailability()       │
                                         └──────────────────────────────┘

           │
           │ reserves
           │
           ↓
┌──────────────────────────────┐
│      Reservation             │
├──────────────────────────────┤
│ - _id: ObjectId              │
│ - userId: ObjectId (FK)      │
│ - bookId: ObjectId (FK)      │
│ - reservationDate: Date      │
│ - expiryDate: Date           │
│ - status: enum               │
│ - notificationSent: boolean  │
├──────────────────────────────┤
│ + createReservation()        │
│ + cancelReservation()        │
│ + getReservations()          │
│ + updateStatus()             │
│ + isExpired()                │
└──────────────────────────────┘
```

---

## Database ER Diagram

```
USER (1) ────────────────── (Many) BORROWRECORD
├─ _id (PK)
├─ email (UNIQUE)          ├─ _id (PK)
├─ password                ├─ userId (FK) → USER
├─ role                    ├─ bookId (FK) → BOOK
└─ credentials             └─ borrowing details

USER (1) ────────────────── (Many) RESERVATION
├─ _id (PK)               ├─ _id (PK)
└─ profile info           ├─ userId (FK) → USER
                          ├─ bookId (FK) → BOOK
                          └─ reservation details

BOOK ─────────────────────── (Referenced by) BORROWRECORD
├─ _id (PK)
├─ title
├─ author
├─ isbn (UNIQUE)
├─ quantity
├─ available
└─ details

BOOK ─────────────────────── (Referenced by) RESERVATION
├─ _id (PK)
└─ inventory info
```

---

## UI/UX Design

### Pages Overview

#### 1. Login Page
- Email and password input fields
- Remember me option (future)
- Registration link
- "Forgot Password" link (future)
- Professional styling with brand colors

#### 2. Registration Page
- Name, Email, Password, Confirm Password fields
- Client-side validation
- Terms and conditions (future)
- Login link
- Welcome message

#### 3. Book Catalog Page
- Book cards in grid layout
- Search bar for title/author/ISBN
- Category filter dropdown
- Pagination controls
- Book cover image placeholder
- Availability status badge
- Quick "Borrow" button on card
- Modal for detailed book view

#### 4. User Dashboard (Member)
- Tabs: "My Books" and "My Reservations"
- My Books section:
  - List of currently borrowed books
  - Due date with color coding (green/red)
  - Days remaining or "OVERDUE" status
  - Fine amount if applicable
  - "Return Book" button
- Reservations section:
  - List of reserved books
  - Reservation status
  - "Cancel Reservation" button

#### 5. User Profile Page
- Display user information (read-only)
- Editable fields: name, phone, address
- Save changes button
- Success/error messages

#### 6. Admin Panel
- Tabs: "Manage Books" and "Manage Users"
- Books management:
  - Add New Book form
  - Books table with all details
  - Edit and Delete buttons
  - Search and filter functionality
- Users management:
  - Users table with roles
  - Delete button for each user
  - Role badges with color coding

#### 7. Librarian Panel
- Tabs: "Borrowing Records", "Reservations", "Inventory"
- Borrowing Records:
  - Filter by status
  - Table with member, book, dates, status
  - Fine calculation display
- Reservations:
  - List of all reservations
  - Filter by status
  - Member and book information
- Inventory:
  - Complete book listing
  - Quantity and availability
  - Book location

### Color Scheme
- Primary: Blue (#2563eb)
- Secondary: Green (#16a34a)
- Danger: Red (#dc2626)
- Background: Light Gray (#f9fafb)
- Text: Dark Gray (#111827)

### Typography
- Heading: Bold, 24-32px
- Subheading: Semi-bold, 18-20px
- Body: Regular, 14-16px
- Buttons: Semi-bold, 14px

---

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Git

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd library-management-system/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env**
   ```
   MONGODB_URI=mongodb://localhost:27017/library-management
   JWT_SECRET=your-secret-key-change-in-production
   PORT=5000
   NODE_ENV=development
   ```

5. **Start MongoDB**
   - If using local MongoDB:
     ```bash
     mongod
     ```
   - If using MongoDB Atlas, ensure connection string is in .env

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd library-management-system/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configuration**
   - Frontend automatically proxies API calls to http://localhost:5000
   - Configured in vite.config.js

---

## Running the Application

### Starting Backend Server
```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

Backend will run on http://localhost:5000

### Starting Frontend Development Server
```bash
cd frontend
npm run dev
```

Frontend will run on http://localhost:3000

### Build for Production

**Frontend Build**
```bash
cd frontend
npm run build
```

Generates optimized build in `dist/` folder.

---

## Project Structure

### Backend Structure
```
backend/
├── models/
│   ├── User.js          # User schema and model
│   ├── Book.js          # Book schema and model
│   ├── BorrowRecord.js  # Borrow record schema and model
│   └── Reservation.js   # Reservation schema and model
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── books.js         # Book management routes
│   ├── borrowing.js     # Borrowing routes
│   ├── reservations.js  # Reservation routes
│   └── users.js         # User management routes
├── middleware/
│   └── auth.js          # JWT and RBAC middleware
├── server.js            # Express app setup
├── package.json         # Dependencies
├── .env.example         # Environment variables template
└── .gitignore          # Git ignore file
```

### Frontend Structure
```
frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Register.jsx        # Registration page
│   │   ├── BookCatalog.jsx     # Book listing and search
│   │   ├── Dashboard.jsx       # Member dashboard
│   │   ├── Profile.jsx         # User profile
│   │   ├── AdminPanel.jsx      # Admin management
│   │   └── LibrarianPanel.jsx  # Librarian management
│   ├── components/
│   │   ├── Navigation.jsx      # Header/navbar
│   │   └── ProtectedRoute.jsx  # Protected route wrapper
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication context
│   ├── services/
│   │   └── api.js              # API client and endpoints
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # TailwindCSS configuration
├── postcss.config.js          # PostCSS configuration
├── package.json               # Dependencies
└── .gitignore                 # Git ignore file
```

---

## API Testing Guide

### Using Postman

1. **Register a User**
   ```
   POST http://localhost:5000/api/auth/register
   Body (JSON):
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "password123"
   }
   ```

2. **Login**
   ```
   POST http://localhost:5000/api/auth/login
   Body (JSON):
   {
     "email": "john@example.com",
     "password": "password123"
   }
   Response contains token
   ```

3. **Get Current User**
   ```
   GET http://localhost:5000/api/auth/me
   Header: Authorization: Bearer <token>
   ```

4. **Get All Books**
   ```
   GET http://localhost:5000/api/books?search=&category=&page=1&limit=10
   ```

5. **Create a Book (Admin/Librarian)**
   ```
   POST http://localhost:5000/api/books
   Header: Authorization: Bearer <token>
   Body (JSON):
   {
     "title": "The Great Gatsby",
     "author": "F. Scott Fitzgerald",
     "isbn": "978-0743273565",
     "category": "Fiction",
     "description": "A classic novel",
     "publisher": "Scribner",
     "quantity": 5,
     "location": "Shelf A1"
   }
   ```

6. **Checkout a Book**
   ```
   POST http://localhost:5000/api/borrowing/checkout
   Header: Authorization: Bearer <token>
   Body (JSON):
   {
     "bookId": "book_id_here"
   }
   ```

7. **Return a Book**
   ```
   POST http://localhost:5000/api/borrowing/checkin
   Header: Authorization: Bearer <token>
   Body (JSON):
   {
     "borrowRecordId": "borrow_record_id_here"
   }
   ```

---

## User Manual

### For Members

#### How to Register
1. Click "Register" link on login page
2. Enter your full name, email, and password
3. Click "Register" button
4. You'll be automatically logged in

#### How to Browse Books
1. After login, you'll be on the Book Catalog page
2. Use search bar to search by title, author, or ISBN
3. Use category filter to filter books
4. Click "View Details" to see more information
5. Books show availability status

#### How to Borrow a Book
1. Find a book you want to borrow
2. If available, click "Borrow" button
3. Book will be added to your account
4. Due date is automatically set to 14 days from today

#### How to Return a Book
1. Go to Dashboard → My Books
2. Find the book you want to return
3. Click "Return Book" button
4. If overdue, fine will be calculated and displayed
5. Book is returned to inventory

#### How to Reserve a Book
1. Find a book that is currently unavailable
2. Click "Reserve" button (if available)
3. Reservation is created for 7 days
4. When book becomes available, you'll be notified

#### How to Update Profile
1. Click your name in top right → Profile
2. Edit name, phone, address
3. Click "Save Changes"
4. Confirmation message appears

### For Librarians

#### How to View Borrowing Records
1. Login with librarian account
2. Click "Librarian Panel"
3. Go to "Borrowing Records" tab
4. Filter by status if needed
5. View member details, book, dates, and calculated fines

#### How to Manage Inventory
1. In Librarian Panel, go to "Inventory" tab
2. View complete list of all books
3. Check availability and location
4. Track borrowed copies

#### How to View Reservations
1. In Librarian Panel, go to "Reservations" tab
2. View all pending, fulfilled, and cancelled reservations
3. Filter by status
4. Track reservation expiry dates

### For Admins

#### How to Add a Book
1. Login with admin account
2. Click "Admin Panel"
3. Go to "Manage Books" tab
4. Click "+ Add New Book"
5. Fill in all book details
6. Click "Add Book"

#### How to Edit a Book
1. In "Manage Books" tab, find the book
2. Click "Edit" button
3. Modify book information
4. Click "Update Book"

#### How to Delete a Book
1. In "Manage Books" tab, find the book
2. Click "Delete" button
3. Confirm deletion

#### How to Manage Users
1. In Admin Panel, go to "Manage Users" tab
2. View all registered users
3. See user roles and contact information
4. Click "Delete" to remove a user account

---

## Future Enhancements

### Phase 2 Features
1. **Email Notifications**
   - Due date reminders
   - Overdue notifications
   - Reservation fulfilled notifications

2. **SMS Notifications**
   - Critical alerts via SMS
   - Overdue payment reminders

3. **Payment Integration**
   - Online fine payment
   - Renew membership online
   - Book purchase option

4. **Advanced Reporting**
   - Borrowing analytics
   - Popular books report
   - Member activity report
   - Revenue reports

5. **Enhanced Search**
   - Full-text search
   - Advanced filters
   - Saved searches

### Phase 3 Features
1. **Mobile Application**
   - React Native app
   - Book scanning
   - Mobile notifications

2. **Barcode System**
   - Barcode generation
   - Quick checkout/checkin via barcode

3. **Rating & Reviews**
   - Members can rate books
   - Members can write reviews
   - Recommendation system

4. **Wishlist & Reading List**
   - Save favorite books
   - Create reading lists
   - Share lists with others

5. **Multi-location Support**
   - Multiple library branches
   - Inter-library transfers
   - Branch inventory management

### Phase 4 Features
1. **Integration APIs**
   - Google Books API
   - ISBN lookup
   - Google Maps integration

2. **Business Intelligence**
   - Dashboard analytics
   - Predictive analytics
   - Trend analysis

3. **Accessibility**
   - Multi-language support
   - Accessibility standards compliance
   - Screen reader support

4. **Security Enhancements**
   - Two-factor authentication
   - OAuth integration
   - API rate limiting
   - Advanced encryption

---

## Troubleshooting

### Common Issues

#### Issue: MongoDB connection failed
**Solution**:
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify connection string format

#### Issue: Port 5000 already in use
**Solution**:
- Change PORT in .env
- Or kill process: `lsof -i :5000` (Mac/Linux)

#### Issue: Frontend can't connect to backend
**Solution**:
- Ensure backend is running on port 5000
- Check vite.config.js proxy settings
- Clear browser cache

#### Issue: JWT token expired
**Solution**:
- Login again to get new token
- Token expires after 7 days

#### Issue: Logout not working
**Solution**:
- Clear browser localStorage
- Close and reopen browser

---

## Performance Optimization

### Current Optimizations
- Pagination for large datasets
- Indexed database queries
- JWT for stateless authentication
- React components are modular

### Recommended Optimizations
- Implement caching (Redis)
- Add database indexes on frequently queried fields
- Implement API response compression
- Use CDN for static assets
- Implement lazy loading for images
- Use database query optimization
- Implement server-side pagination

---

## Security Measures

### Implemented Security
1. **Password Hashing**: bcrypt with 10 salt rounds
2. **JWT Authentication**: 7-day expiry
3. **Role-Based Access Control**: API-level authorization
4. **Input Validation**: All inputs validated
5. **CORS Configuration**: Proper CORS headers
6. **Secure Headers**: Will include in production

### Recommended Additional Security
1. **HTTPS**: Use SSL certificates in production
2. **Rate Limiting**: Prevent API abuse
3. **API Key Management**: For external integrations
4. **Security Logging**: Log suspicious activities
5. **Data Encryption**: Encrypt sensitive data
6. **Regular Backups**: MongoDB backups
7. **Penetration Testing**: Regular security audits

---

## Support & Maintenance

### Contact Information
For support, issues, or feature requests, please open an issue on the GitHub repository.

### Version History
- **v1.0.0** (Current): Initial release
  - Core system with book management
  - User authentication and authorization
  - Borrowing and reservation system
  - Admin and librarian panels

---

## License
This project is licensed under the MIT License.

---

## Contributors
This Library Management System was created as a comprehensive solution for managing library operations efficiently.

---

**Documentation Last Updated**: February 2025
**System Version**: 1.0.0
