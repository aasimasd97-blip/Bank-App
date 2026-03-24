# 🏦 Bank Management System - Full Stack

A complete full-stack Bank Management System built with modern technologies.

## 📋 Project Structure

```
bank-app/
├── backend/                 # Node.js + Express + MongoDB
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── utils/             # Utility functions
│   ├── server.js          # Main server file
│   ├── .env               # Environment variables
│   └── package.json       # Dependencies
│
└── frontend/               # React.js
    ├── public/            # Static files
    ├── src/
    │   ├── components/    # Reusable components
    │   ├── context/       # React Context
    │   ├── hooks/         # Custom hooks
    │   ├── pages/         # Page components
    │   ├── services/      # API services
    │   ├── styles/        # CSS files
    │   ├── App.js         # Main App
    │   └── index.js       # Entry point
    ├── .env               # Environment variables
    └── package.json       # Dependencies
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (running locally or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
npm install
```

2. Create `.env` file:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bank-app
JWT_SECRET=your_secure_jwt_secret_key
JWT_EXPIRE=7d
```

3. Start the server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
npm install
```

2. Start development server:
```bash
npm start
```

App will open at `http://localhost:3000`

## 🔧 Backend API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/current-user` - Get current user (protected)

### Accounts
- `GET /api/account` - Get all user accounts (protected)
- `POST /api/account/create` - Create new account (protected)
- `GET /api/account/:accountId/balance` - Get account balance (protected)
- `GET /api/account/:accountId/details` - Get account details (protected)

### Transactions
- `POST /api/transaction/:accountId/transfer` - Transfer money (protected)
- `POST /api/transaction/:accountId/deposit` - Deposit money (protected)
- `POST /api/transaction/:accountId/withdraw` - Withdraw money (protected)
- `GET /api/transaction/:accountId/history` - Get transaction history (protected)

## ✨ Features

### Authentication & Security
- JWT token-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Rate limiting on login attempts
- Authorization checks

### Account Management
- Multiple account types (SAVINGS, CURRENT)
- Unique account number generation
- Real-time balance tracking
- Account creation and management

### Transactions
- Money transfer between accounts
- Deposits and withdrawals
- Transaction history with pagination
- Daily withdrawal limits
- Atomic database transactions
- Transaction reference numbers

### Frontend
- Modern responsive UI
- Login and signup pages
- Dashboard with account overview
- Account cards with balance display
- Transfer interface
- Transaction history viewer
- Error handling and loading states
- Success notifications

## 🔐 Security Features

1. **JWT Authentication** - Secure token-based auth
2. **Password Hashing** - bcrypt with salt
3. **Input Validation** - express-validator
4. **Rate Limiting** - Prevent brute force attacks
5. **Authorization** - Role-based access control
6. **CORS** - Cross-origin resource sharing
7. **Error Handling** - Centralized error middleware

## 📊 Database Models

### User Model
- name, email (unique), password (hashed), role (USER/ADMIN)
- Timestamps: createdAt, updatedAt

### Account Model
- accountNumber (unique, auto-generated)
- balance, type (SAVINGS/CURRENT)
- user (reference to User)
- dailyWithdrawalLimit, dailyWithdrawnAmount
- isActive flag
- Timestamps

### Transaction Model
- fromAccount, toAccount (references)
- amount, type (DEPOSIT/WITHDRAW/TRANSFER)
- status (PENDING/SUCCESS/FAILED)
- referenceNumber (unique)
- description, date
- Timestamps

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **morgan** - Logging
- **CORS** - Cross-origin support

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Material UI** - Component library
- **Tailwind CSS** - Styling
- **Recharts** - Charts
- **Context API** - State management

## 📝 API Request Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Transfer Money
```bash
POST /api/transaction/:accountId/transfer
Authorization: Bearer <token>
Content-Type: application/json

{
  "toAccountNumber": "ACC234567890123",
  "amount": 500,
  "description": "Payment for services"
}
```

### Get Transaction History
```bash
GET /api/transaction/:accountId/history?page=1&limit=10
Authorization: Bearer <token>
```

## 🚨 Error Handling

The API returns standardized error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": []
}
```

Error codes:
- 400 - Bad Request
- 401 - Unauthorized
- 403 - Forbidden
- 404 - Not Found
- 500 - Server Error

## 📱 Frontend Pages

1. **Login Page** - User authentication
2. **Signup Page** - New account registration
3. **Dashboard** - Main account overview
4. **Transfer Page** - Money transfer interface
5. **Transaction History** - Transaction records

## 🔄 Workflow

1. User registers/logs in
2. Automatic SAVINGS account created
3. User can create additional accounts
4. Transfer money between accounts
5. View transaction history
6. Track daily withdrawal limits

## 📈 Future Enhancements

- [ ] Admin dashboard
- [ ] Transaction search and filtering
- [ ] Account statements (PDF export)
- [ ] Scheduled transfers
- [ ] Bill payments
- [ ] Loan management
- [ ] Investment portfolio
- [ ] Mobile app
- [ ] Two-factor authentication
- [ ] Face recognition login

## 🤝 Contributing

Feel free to fork, modify, and contribute!

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Happy Banking! 🎉**
