# Bank App - Getting Started Guide

## Prerequisites
- Node.js v14+ and npm
- MongoDB (local or Atlas)
- Git (optional)

## 🚀 Fresh Start Setup

### Option 1: Local MongoDB

1. **Install MongoDB** (if not already installed)
   - Download from https://www.mongodb.com/try/download/community
   - Install and start MongoDB service

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run dev
   ```

3. **Frontend Setup** (in new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```

### Option 2: MongoDB Atlas (Cloud)

1. **Create MongoDB Atlas account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get connection string

2. **Update backend .env**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bank-app
   ```

3. **Continue with steps 2-3 from Option 1**

### Option 3: Docker (Recommended)

1. **Install Docker** (if not already installed)

2. **Start MongoDB with Docker**
   ```bash
   docker-compose up -d
   ```

3. **Backend Setup**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

4. **Frontend Setup** (in new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```

## 📋 Test the Application

### 1. Register a New User
- Go to http://localhost:3000/signup
- Fill in the registration form
- A SAVINGS account is automatically created

### 2. Login
- Go to http://localhost:3000/login
- Use your credentials

### 3. Test Features
- **View Accounts**: Dashboard shows all your accounts
- **Create Account**: Click "Create New Account" button
- **Transfer Money**: 
  - Click "Transfer" on any account
  - Create a second account first
  - Use its account number to transfer
- **View History**: Click "History" to see transactions

## 🧪 Test Users (After Initial Setup)

You can create multiple test users:
- User 1: john@example.com / password123
- User 2: jane@example.com / password123
- User 3: bob@example.com / password123

Then use different accounts for transfers.

## 🔧 Development Commands

### Backend
```bash
cd backend

# Start development server with hot reload
npm run dev

# Start production server
npm start

# Run tests
npm test
```

### Frontend
```bash
cd frontend

# Start development server
npm start

# Build for production
npm build

# Run tests
npm test
```

## 📊 Project Structure

```
backend/
├── models/              # Database schemas
├── controllers/         # Request handlers
├── services/           # Business logic
├── routes/             # API endpoints
├── middleware/         # Custom middleware
├── utils/              # Helper functions
└── server.js           # Entry point

frontend/
├── pages/              # Main pages
├── components/         # Components
├── services/           # API calls
├── context/            # State management
├── hooks/              # Custom hooks
└── styles/             # CSS files
```

## 🔌 API Endpoints Quick Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/account | Get all accounts |
| POST | /api/account/create | Create account |
| GET | /api/account/:id/balance | Get balance |
| POST | /api/transaction/:id/transfer | Transfer money |
| GET | /api/transaction/:id/history | Get history |

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check MongoDB is running
- Verify MONGODB_URI in .env
- Check firewall settings

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: `PORT=3001 npm start`

### CORS Error
- Ensure backend is running on port 5000
- Check frontend .env API_URL

### Module Not Found
```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learn More

- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Mongoose Docs](https://mongoosejs.com/)

## ✅ Checklist

- [ ] Node.js installed
- [ ] MongoDB running
- [ ] Backend npm dependencies installed
- [ ] Frontend npm dependencies installed
- [ ] Backend server running (port 5000)
- [ ] Frontend development server running (port 3000)
- [ ] Can register a new user
- [ ] Can login
- [ ] Can view accounts
- [ ] Can create new account
- [ ] Can transfer money
- [ ] Can view transaction history

## 🎉 You're Ready!

If all checkboxes are complete, your full-stack Bank Application is ready to use!

For any issues, check the README.md in backend/ or frontend/ folders.
