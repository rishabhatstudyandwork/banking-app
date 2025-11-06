import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { FiCheckCircle, FiPercent, FiDollarSign, FiCalendar, FiTrendingUp } from 'react-icons/fi';
import '../styles/LoanTypes.css';

const LoanTypes = () => {
  const [loanTypes, setLoanTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLoanTypes();
  }, []);

  const fetchLoanTypes = async () => {
    try {
      const response = await axios.get('/api/loans/types');
      setLoanTypes(response.data);
    } catch (error) {
      console.error('Error fetching loan types:', error);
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

  const loanColors = {
    'Personal': ['#1e40af', '#3b82f6'],
    'Home': ['#059669', '#10b981'],
    'Auto': ['#d97706', '#f59e0b'],
    'Business': ['#7c3aed', '#a855f7'],
    'Education': ['#0891b2', '#06b6d4']
  };

  if (loading) {
    return (
      <div className="loan-types-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="loan-types-page">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Our Loan Products</h1>
          <p>Choose the perfect loan for your needs</p>
        </motion.div>

        <div className="loan-types-grid">
          {loanTypes.map((loan, index) => (
            <motion.div
              key={loan.type}
              className="loan-type-card-large"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -10 }}
              style={{
                borderTop: `4px solid ${loanColors[loan.type][0]}`
              }}
            >
              <div className="loan-header-section">
                <div
                  className="loan-type-icon-wrapper"
                  style={{
                    background: `linear-gradient(135deg, ${loanColors[loan.type][0]} 0%, ${loanColors[loan.type][1]} 100%)`
                  }}
                >
                  <div className="loan-type-icon-large">
                    {loanIcons[loan.type]}
                  </div>
                </div>
                <div className="loan-title-section">
                  <h2>{loan.type} Loan</h2>
                  <div className="interest-rate-large">
                    <FiPercent />
                    <span>{loan.baseRate}% APR</span>
                  </div>
                </div>
              </div>

              <p className="loan-description">{loan.description}</p>

              <div className="loan-details-section">
                <div className="detail-item-new">
                  <FiDollarSign />
                  <div>
                    <span className="detail-title">Loan Amount</span>
                    <span className="detail-info">
                      ₹{loan.minAmount.toLocaleString()} - ₹{loan.maxAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="detail-item-new">
                  <FiCalendar />
                  <div>
                    <span className="detail-title">Max Tenure</span>
                    <span className="detail-info">{loan.maxTenure} years</span>
                  </div>
                </div>
              </div>

              <div className="loan-features">
                <h3>Key Features</h3>
                <ul>
                  {loan.features.map((feature, idx) => (
                    <li key={idx}>
                      <FiCheckCircle className="check-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoanTypes;

