# Bank App Backend

Node.js + Express.js + MongoDB backend for Bank Management System

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bank-app
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
```

3. Make sure MongoDB is running

4. Start server:
```bash
npm run dev
```

## API Endpoints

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

## Features
- JWT authentication
- Password hashing with bcrypt
- MongoDB transactions for atomic operations
- Input validation
- Rate limiting
- Daily withdrawal limits
- Transaction history
- Error handling
