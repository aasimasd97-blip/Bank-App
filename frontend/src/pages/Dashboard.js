import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuthContext';
import { accountService } from '../services/apiService';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const response = await accountService.getAccounts();
      setAccounts(response.data.data);
    } catch (err) {
      setError('Failed to fetch accounts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAccount = async () => {
    try {
      await accountService.createAccount({ type: 'SAVINGS' });
      fetchAccounts();
    } catch (err) {
      setError('Failed to create account');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <div className="dashboard-container"><p>Loading...</p></div>;

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-left">
          <h1>🏦 Bank App</h1>
        </div>
        <div className="nav-right">
          <span>Welcome, {user?.name}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <h2>Your Accounts</h2>
        {error && <div className="error-message">{error}</div>}

        {accounts.length === 0 ? (
          <div className="no-accounts">
            <p>No accounts yet</p>
            <button onClick={handleCreateAccount} className="primary-btn">
              Create First Account
            </button>
          </div>
        ) : (
          <>
            <div className="accounts-grid">
              {accounts.map((account) => (
                <div key={account._id} className="account-card">
                  <div className="account-header">
                    <p className="account-type">{account.type}</p>
                    <p className="account-number">{account.accountNumber}</p>
                  </div>
                  <div className="account-balance">
                    <p className="balance-label">Balance</p>
                    <p className="balance-amount">${account.balance.toFixed(2)}</p>
                  </div>
                  <div className="account-actions">
                    <button
                      onClick={() => navigate(`/transfer/${account._id}`)}
                      className="action-btn transfer-btn"
                    >
                      Transfer
                    </button>
                    <button
                      onClick={() => navigate(`/history/${account._id}`)}
                      className="action-btn history-btn"
                    >
                      History
                    </button>
                  </div>
                  <p className="account-date">
                    {new Date(account.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>

            <div className="create-account-section">
              <button onClick={handleCreateAccount} className="primary-btn">
                + Create New Account
              </button>
            </div>

            {accounts.length > 0 && (
              <div className="dashboard-chart">
                <h3>Account Overview</h3>
                <div className="chart-placeholder">
                  <p>Total Balance: ${accounts.reduce((sum, acc) => sum + acc.balance, 0).toFixed(2)}</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
