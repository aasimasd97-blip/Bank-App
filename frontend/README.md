# Bank App Frontend

React.js frontend for Bank Management System with Material UI and Tailwind CSS styling.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (optional):
```
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Features

- User registration and login
- JWT-based authentication
- Multiple account management
- Money transfer between accounts
- Deposit and withdrawal
- Transaction history with pagination
- Account balance tracking
- Daily withdrawal limits
- Modern UI with Tailwind CSS
- Responsive design
- Dark mode support (ready)
- Error handling and loading states

## Pages

- **Login Page** - User authentication
- **Signup Page** - New user registration
- **Dashboard** - View all accounts and balances
- **Transfer Page** - Transfer money between accounts
- **Transaction History** - View transaction records

## Architecture

- **Components** - Reusable UI components
- **Pages** - Main application pages
- **Services** - API integration with Axios
- **Context** - Authentication and Theme context
- **Hooks** - Custom React hooks for context usage
- **Styles** - CSS files for all pages
