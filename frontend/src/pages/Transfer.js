import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { transactionService, accountService } from '../services/apiService';
import '../styles/Transfer.css';

const Transfer = () => {
  const { accountId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    toAccountNumber: '',
    amount: '',
    description: '',
  });
  const [accountBalance, setAccountBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchBalance();
  }, [accountId]);

  const fetchBalance = async () => {
    try {
      const response = await accountService.getBalance(accountId);
      setAccountBalance(response.data.data.balance);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch account balance');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.toAccountNumber || !formData.amount) {
      setError('Please fill in all required fields');
      return;
    }

    if (parseFloat(formData.amount) === 0) {
      setError('Amount must be greater than 0');
      return;
    }

    setSubmitting(true);

    try {
      await transactionService.transfer(accountId, {
        toAccountNumber: formData.toAccountNumber,
        amount: parseFloat(formData.amount),
        description: formData.description,
      });

      setSuccess('Transfer successful!');
      setFormData({ toAccountNumber: '', amount: '', description: '' });
      fetchBalance();

      setTimeout(() => {
        navigate(`/history/${accountId}`);
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="transfer-container"><p>Loading...</p></div>;

  return (
    <div className="transfer-container">
      <button onClick={() => navigate('/dashboard')} className="back-btn">
        ← Back to Dashboard
      </button>

      <div className="transfer-card">
        <h2>Transfer Money</h2>

        <div className="balance-info">
          <p>Available Balance: <strong>${accountBalance.toFixed(2)}</strong></p>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="toAccountNumber">Recipient Account Number</label>
            <input
              type="text"
              id="toAccountNumber"
              name="toAccountNumber"
              value={formData.toAccountNumber}
              onChange={handleChange}
              placeholder="Enter recipient account number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description (Optional)</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add a note for this transfer"
              rows="3"
            />
          </div>

          <button type="submit" disabled={submitting} className="submit-btn">
            {submitting ? 'Processing...' : 'Transfer'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Transfer;
