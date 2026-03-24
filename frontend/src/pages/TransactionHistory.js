import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { transactionService } from '../services/apiService';
import '../styles/TransactionHistory.css';

const TransactionHistory = () => {
  const { accountId } = useParams();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchTransactionHistory();
  }, [accountId]);

  const fetchTransactionHistory = async () => {
    try {
      setLoading(true);
      const response = await transactionService.getHistory(accountId, {
        page: 1,
        limit: 10,
      });
      setTransactions(response.data.data.transactions);
      setPagination(response.data.data.pagination);
    } catch (err) {
      setError('Failed to fetch transaction history');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="history-container"><p>Loading...</p></div>;

  return (
    <div className="history-container">
      <button onClick={() => navigate('/dashboard')} className="back-btn">
        ← Back to Dashboard
      </button>

      <div className="history-card">
        <h2>Transaction History</h2>

        {error && <div className="error-message">{error}</div>}

        {transactions.length === 0 ? (
          <p className="no-transactions">No transactions found</p>
        ) : (
          <>
            <div className="transactions-table">
              <div className="table-header">
                <div>Date</div>
                <div>Type</div>
                <div>From/To</div>
                <div>Amount</div>
                <div>Status</div>
              </div>

              {transactions.map((txn) => (
                <div key={txn._id} className="table-row">
                  <div>{new Date(txn.date).toLocaleDateString()}</div>
                  <div className={`type ${txn.type.toLowerCase()}`}>
                    {txn.type}
                  </div>
                  <div>
                    {txn.type === 'TRANSFER'
                      ? txn.fromAccount?.accountNumber || txn.toAccount?.accountNumber
                      : txn.toAccount?.accountNumber}
                  </div>
                  <div className="amount">${txn.amount.toFixed(2)}</div>
                  <div className={`status ${txn.status.toLowerCase()}`}>
                    {txn.status}
                  </div>
                </div>
              ))}
            </div>

            <div className="pagination-info">
              <p>
                Page {pagination.page} of {pagination.pages} | Total: {pagination.total} transactions
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
