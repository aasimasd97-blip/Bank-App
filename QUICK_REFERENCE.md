# ⚡ Quick Reference Guide

## 🚀 Start Project in 2 Minutes

### Step 1: Terminal 1 (Backend)
```bash
cd backend
npm install
npm run dev
```
Expected output: `Server is running on port 5000`

### Step 2: Terminal 2 (Frontend)
```bash
cd frontend
npm install
npm start
```
Browser opens automatically at `http://localhost:3000`

## 🧪 Test the App

1. **Sign Up** at `http://localhost:3000/signup`
   - Email: `test@example.com`
   - Password: `test123456`

2. **Login** at `http://localhost:3000/login`

3. **Dashboard** appears with auto-created SAVINGS account

4. **Create Account** - Click "Create New Account"

5. **Transfer Money**
   - Click "Transfer" on first account
   - Use second account's number
   - Enter amount (max depends on balance)

6. **View History** - Click "History" to see all transactions

## 📁 Important Folders

| Folder | Purpose |
|--------|---------|
| `backend/models` | Database schemas |
| `backend/services` | Business logic |
| `backend/controllers` | API handlers |
| `backend/routes` | URL endpoints |
| `frontend/pages` | React pages |
| `frontend/context` | State management |
| `frontend/services` | API calls |

## 🔗 Important Files

| File | Purpose |
|------|---------|
| `backend/server.js` | Express app setup |
| `backend/config/db.js` | MongoDB connection |
| `frontend/src/App.js` | React routing |
| `frontend/src/context/AuthContext.js` | Auth state |
| `docker-compose.yml` | MongoDB Docker |

## 📡 API Quick Reference

### Get Token
```bash
POST /api/auth/login
{
  "email": "test@example.com",
  "password": "test123456"
}
```

### Use Token
```bash
Authorization: Bearer <token_from_response>
```

### Get Accounts
```bash
GET /api/account
Header: Authorization: Bearer <token>
```

### Transfer Money
```bash
POST /api/transaction/{accountId}/transfer
Header: Authorization: Bearer <token>
{
  "toAccountNumber": "ACC...",
  "amount": 100
}
```

## 🐛 Common Issues & Fixes

### MongoDB Not Running
```bash
# Start MongoDB
mongod

# OR use Docker
docker-compose up -d
```

### Port Already in Use
```bash
# Change backend port in .env
PORT=5001

# Or change frontend
PORT=3001 npm start
```

### CORS Error
- Make sure backend runs on port 5000
- Check `.env` in frontend has correct API URL

### Module Not Found
```bash
# Clear and reinstall
rm -rf node_modules
npm install
```

## 🎯 Key Concepts

| Concept | Meaning |
|---------|---------|
| JWT | Secure token for authentication |
| bcrypt | Password hashing algorithm |
| Mongoose | MongoDB object mapper |
| Context API | React state management |
| Axios | HTTP client library |
| Rate Limit | Prevent too many requests |

## 📊 Database Models Quick Reference

### User
```javascript
{
  name: "John Doe",
  email: "john@example.com",
  password: "hashed",
  role: "USER"
}
```

### Account
```javascript
{
  accountNumber: "ACC...",
  balance: 5000,
  type: "SAVINGS",
  user: ObjectId,
  dailyWithdrawalLimit: 5000
}
```

### Transaction
```javascript
{
  fromAccount: ObjectId,
  toAccount: ObjectId,
  amount: 500,
  type: "TRANSFER",
  status: "SUCCESS"
}
```

## 🎨 Frontend Routes

| Route | Page |
|-------|------|
| `/login` | Login page |
| `/signup` | Registration |
| `/dashboard` | Main dashboard |
| `/transfer/:accountId` | Transfer page |
| `/history/:accountId` | History page |

## 🔐 Security Notes

- Never commit `.env` files
- Change JWT_SECRET in production
- Use HTTPS in production
- Implement 2FA for production
- Validate all inputs server-side

## 📚 Documentation Files

| File | Content |
|------|---------|
| `README.md` | Project overview |
| `GETTING_STARTED.md` | Setup guide |
| `API_DOCUMENTATION.md` | API reference |
| `PROJECT_SUMMARY.md` | Complete structure |
| `backend/README.md` | Backend docs |
| `frontend/README.md` | Frontend docs |

## 💡 Pro Tips

1. **Use Postman** - Test API endpoints easily
2. **Check Console** - Debug issues in browser F12
3. **MongoDB Compass** - Visualize database
4. **React DevTools** - Debug React state
5. **Network Tab** - Check API calls

## 🔄 Development Workflow

```
1. Make code changes
2. Frontend auto-reloads (npm start)
3. Backend auto-reloads (npm run dev)
4. Test in browser at http://localhost:3000
5. Check backend logs in terminal
6. Check browser DevTools (F12)
```

## 🚀 Deployment Checklist

- [ ] Test all features locally
- [ ] Update JWT_SECRET in production
- [ ] Use MongoDB Atlas instead of local
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Setup proper CORS
- [ ] Use environment variables
- [ ] Test API endpoints
- [ ] Optimize frontend build
- [ ] Monitor logs

## 📞 Useful Commands

```bash
# Backend
npm run dev              # Start with hot reload
npm start               # Start production
npm test                # Run tests

# Frontend
npm start               # Start dev server
npm build               # Create production build
npm test                # Run tests

# Database
docker-compose up -d    # Start MongoDB
docker-compose down     # Stop MongoDB
```

## 🎓 Learning Resources

- Express.js: https://expressjs.com
- React: https://react.dev
- MongoDB: https://docs.mongodb.com
- JWT: https://jwt.io
- Mongoose: https://mongoosejs.com

---

**Need help?** Check the full documentation in `README.md` or `GETTING_STARTED.md`
