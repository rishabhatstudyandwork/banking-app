import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiDollarSign, FiPercent, FiCalendar, FiTrendingUp } from 'react-icons/fi';
import '../styles/LoanComparison.css';

const LoanComparison = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    amount: '',
    tenure: '',
    creditScore: user?.creditScore || 700
  });
  const [comparisons, setComparisons] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('/api/loans/compare', formData);
      setComparisons(response.data);
    } catch (error) {
      console.error('Error comparing loans:', error);
      alert('Error comparing loans. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loanIcons = {
    'Personal': '👤',
    'Home': '🏠',
    'Auto': '🚗',
    'Business': '💼',
    'Education': '🎓'
  };

  return (
    <div className="comparison-page">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Compare Loan Options</h1>
          <p>Enter your requirements to compare different loan types</p>
        </motion.div>

        <div className="comparison-content">
          {/* Input Form */}
          <motion.div
            className="comparison-form-wrapper"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="comparison-form glass">
              <h2>Loan Details</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>
                    <FiDollarSign />
                    Loan Amount (₹)
                  </label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="e.g., 50000"
                    required
                    min="1000"
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FiCalendar />
                    Loan Tenure (years)
                  </label>
                  <input
                    type="number"
                    name="tenure"
                    value={formData.tenure}
                    onChange={handleChange}
                    placeholder="e.g., 5"
                    required
                    min="1"
                    max="30"
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FiTrendingUp />
                    Credit Score
                  </label>
                  <input
                    type="number"
                    name="creditScore"
                    value={formData.creditScore}
                    onChange={handleChange}
                    required
                    min="300"
                    max="850"
                  />
                </div>

                <button type="submit" className="btn-primary btn-block" disabled={loading}>
                  {loading ? (
                    <div className="spinner-small"></div>
                  ) : (
                    <>
                      Compare Loans
                      <FiTrendingUp />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Results */}
          {comparisons.length > 0 && (
            <motion.div
              className="comparison-results"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2>Comparison Results</h2>
              <div className="comparison-grid">
                {comparisons.map((loan, index) => (
                  <motion.div
                    key={loan.loanType}
                    className="comparison-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                  >
                    <div className="loan-type-header">
                      <div className="loan-icon-large">{loanIcons[loan.loanType]}</div>
                      <h3>{loan.loanType} Loan</h3>
                    </div>

                    <div className="comparison-details">
                      <div className="detail-item">
                        <FiPercent className="detail-icon" />
                        <div>
                          <span className="detail-label">Interest Rate</span>
                          <span className="detail-value">{loan.interestRate.toFixed(2)}%</span>
                        </div>
                      </div>

                      <div className="detail-item highlight">
                        <FiDollarSign className="detail-icon" />
                        <div>
                          <span className="detail-label">Monthly Payment</span>
                          <span className="detail-value">₹{loan.monthlyPayment}</span>
                        </div>
                      </div>

                      <div className="detail-item">
                        <span className="detail-label">Total Interest</span>
                        <span className="detail-value">₹{loan.totalInterest}</span>
                      </div>

                      <div className="detail-item">
                        <span className="detail-label">Total Amount</span>
                        <span className="detail-value total-amount">₹{loan.totalAmount}</span>
                      </div>
                    </div>

                    <div className="comparison-footer">
                      <span className="best-rate-badge">Best Rate</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Empty State */}
          {comparisons.length === 0 && !loading && (
            <motion.div
              className="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="empty-icon">📊</div>
              <h3>Start Comparing</h3>
              <p>Enter your loan details to see personalized rates and comparisons</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoanComparison;

