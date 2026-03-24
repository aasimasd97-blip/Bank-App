# Bank Management System - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require a JWT token. Include it in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### 1. Register User
Create a new user account.

**Endpoint:** `POST /auth/register`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "60d5ec49c1234567890abcd1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "USER"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error (400):**
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

---

### 2. Login User
Authenticate with email and password.

**Endpoint:** `POST /auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "60d5ec49c1234567890abcd1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "USER"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 3. Get Current User
Get details of the logged-in user.

**Endpoint:** `GET /auth/current-user`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "60d5ec49c1234567890abcd1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "USER"
    }
  }
}
```

---

## Account Endpoints

### 1. Get All User Accounts
Retrieve all accounts for the logged-in user.

**Endpoint:** `GET /account`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "60d5ec49c1234567890abcd2",
      "accountNumber": "ACC234567890123",
      "balance": 5000,
      "type": "SAVINGS",
      "isActive": true,
      "createdAt": "2024-01-15T10:30:00Z"
    },
    {
      "_id": "60d5ec49c1234567890abcd3",
      "accountNumber": "ACC234567890124",
      "balance": 2000,
      "type": "CURRENT",
      "isActive": true,
      "createdAt": "2024-01-20T14:45:00Z"
    }
  ]
}
```

---

### 2. Create New Account
Create a new account for the logged-in user.

**Endpoint:** `POST /account/create`

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "type": "SAVINGS"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Account created successfully",
  "data": {
    "_id": "60d5ec49c1234567890abcd3",
    "accountNumber": "ACC234567890125",
    "balance": 0,
    "type": "SAVINGS",
    "user": "60d5ec49c1234567890abcd1",
    "dailyWithdrawalLimit": 5000,
    "dailyWithdrawnAmount": 0,
    "isActive": true,
    "createdAt": "2024-01-25T11:00:00Z"
  }
}
```

---

### 3. Get Account Balance
Get the balance of a specific account.

**Endpoint:** `GET /account/:accountId/balance`

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `accountId` (path) - The account ID

**Response (200):**
```json
{
  "success": true,
  "data": {
    "accountNumber": "ACC234567890123",
    "balance": 5000,
    "type": "SAVINGS",
    "isActive": true
  }
}
```

---

### 4. Get Account Details
Get detailed information about an account.

**Endpoint:** `GET /account/:accountId/details`

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `accountId` (path) - The account ID

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49c1234567890abcd2",
    "accountNumber": "ACC234567890123",
    "balance": 5000,
    "type": "SAVINGS",
    "user": {
      "_id": "60d5ec49c1234567890abcd1",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "dailyWithdrawalLimit": 5000,
    "dailyWithdrawnAmount": 1000,
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## Transaction Endpoints

### 1. Transfer Money
Transfer money from one account to another.

**Endpoint:** `POST /transaction/:accountId/transfer`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Parameters:**
- `accountId` (path) - The sender's account ID

**Body:**
```json
{
  "toAccountNumber": "ACC234567890124",
  "amount": 500,
  "description": "Payment for services"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Transfer successful",
  "data": {
    "_id": "60d5ec49c1234567890abcd4",
    "fromAccount": "60d5ec49c1234567890abcd2",
    "toAccount": "60d5ec49c1234567890abcd3",
    "amount": 500,
    "type": "TRANSFER",
    "status": "SUCCESS",
    "description": "Payment for services",
    "referenceNumber": "TXN-1642243200000-5432",
    "date": "2024-01-25T14:20:00Z"
  }
}
```

**Error (400):**
```json
{
  "success": false,
  "message": "Insufficient balance"
}
```

---

### 2. Deposit Money
Deposit money into an account.

**Endpoint:** `POST /transaction/:accountId/deposit`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Parameters:**
- `accountId` (path) - The account ID to deposit into

**Body:**
```json
{
  "amount": 1000,
  "description": "Salary deposit"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Deposit successful",
  "data": {
    "_id": "60d5ec49c1234567890abcd5",
    "toAccount": "60d5ec49c1234567890abcd2",
    "amount": 1000,
    "type": "DEPOSIT",
    "status": "SUCCESS",
    "description": "Salary deposit",
    "referenceNumber": "TXN-1642243260000-7821",
    "date": "2024-01-25T14:21:00Z"
  }
}
```

---

### 3. Withdraw Money
Withdraw money from an account.

**Endpoint:** `POST /transaction/:accountId/withdraw`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Parameters:**
- `accountId` (path) - The account ID to withdraw from

**Body:**
```json
{
  "amount": 500,
  "description": "Cash withdrawal"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Withdrawal successful",
  "data": {
    "_id": "60d5ec49c1234567890abcd6",
    "toAccount": "60d5ec49c1234567890abcd2",
    "amount": 500,
    "type": "WITHDRAW",
    "status": "SUCCESS",
    "description": "Cash withdrawal",
    "referenceNumber": "TXN-1642243320000-4156",
    "date": "2024-01-25T14:22:00Z"
  }
}
```

**Error (400):**
```json
{
  "success": false,
  "message": "Daily withdrawal limit exceeded. Remaining limit: 3500"
}
```

---

### 4. Get Transaction History
Get transaction history for an account with pagination.

**Endpoint:** `GET /transaction/:accountId/history`

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `accountId` (path) - The account ID
- `page` (query, optional) - Page number (default: 1)
- `limit` (query, optional) - Records per page (default: 10)
- `type` (query, optional) - Filter by type: DEPOSIT, WITHDRAW, TRANSFER

**Example URL:**
```
GET /transaction/60d5ec49c1234567890abcd2/history?page=1&limit=10&type=TRANSFER
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "transactions": [
      {
        "_id": "60d5ec49c1234567890abcd4",
        "fromAccount": {
          "_id": "60d5ec49c1234567890abcd2",
          "accountNumber": "ACC234567890123"
        },
        "toAccount": {
          "_id": "60d5ec49c1234567890abcd3",
          "accountNumber": "ACC234567890124"
        },
        "amount": 500,
        "type": "TRANSFER",
        "status": "SUCCESS",
        "description": "Payment for services",
        "referenceNumber": "TXN-1642243200000-5432",
        "date": "2024-01-25T14:20:00Z"
      },
      {
        "_id": "60d5ec49c1234567890abcd5",
        "fromAccount": null,
        "toAccount": {
          "_id": "60d5ec49c1234567890abcd2",
          "accountNumber": "ACC234567890123"
        },
        "amount": 1000,
        "type": "DEPOSIT",
        "status": "SUCCESS",
        "description": "Salary deposit",
        "referenceNumber": "TXN-1642243260000-7821",
        "date": "2024-01-25T14:21:00Z"
      }
    ],
    "pagination": {
      "total": 2,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

---

## Error Codes and Messages

| Status | Code | Message | Cause |
|--------|------|---------|-------|
| 400 | Bad Request | Validation error | Invalid input data |
| 400 | Bad Request | Insufficient balance | Not enough funds |
| 400 | Bad Request | Daily withdrawal limit exceeded | Exceeded daily limit |
| 401 | Unauthorized | Invalid token | Token expired or invalid |
| 401 | Unauthorized | No token provided | Missing Authorization header |
| 403 | Forbidden | Not authorized | Access denied |
| 404 | Not Found | Account not found | Account doesn't exist |
| 404 | Not Found | User not found | User doesn't exist |
| 429 | Too Many Requests | Too many requests | Rate limit exceeded |
| 500 | Server Error | Internal Server Error | Server-side issue |

---

## Rate Limiting

- **General limit:** 100 requests per 15 minutes per IP
- **Login limit:** 5 attempts per 15 minutes per IP

Response when limit exceeded:
```json
{
  "success": false,
  "message": "Too many requests from this IP"
}
```

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Accounts
```bash
curl -X GET http://localhost:5000/api/account \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Transfer
```bash
curl -X POST http://localhost:5000/api/transaction/ACCOUNT_ID/transfer \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "toAccountNumber": "ACC234567890124",
    "amount": 500,
    "description": "Payment"
  }'
```

---

## Response Format

All responses follow this format:

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## Notes

1. All monetary amounts are in the base currency unit (e.g., dollars)
2. All dates are in ISO 8601 format
3. Account numbers are auto-generated and unique
4. Password must be at least 6 characters
5. Email must be a valid format
6. Daily withdrawal limit is reset at midnight (user's local time)
7. All transactions are atomic (all-or-nothing)

---

For more information, refer to the main README.md
