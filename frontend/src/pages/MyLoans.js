import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { 
  FiFileText, 
  FiDollarSign, 
  FiCalendar, 
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
  FiPlus
} from 'react-icons/fi';
import '../styles/MyLoans.css';

const MyLoans = () => {
  const { user } = useAuth();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await axios.get('/api/loans/my-loans', {
        headers: { 'user-id': user?.id }
      });
      setLoans(response.data);
    } catch (error) {
      console.error('Error fetching loans:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved':
      case 'Disbursed':
        return <FiCheckCircle className="status-icon approved" />;
      case 'Rejected':
        return <FiAlertCircle className="status-icon rejected" />;
      default:
        return <FiClock className="status-icon pending" />;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Approved':
      case 'Disbursed':
        return 'badge-approved';
      case 'Rejected':
        return 'badge-rejected';
      default:
        return 'badge-pending';
    }
  };

  const getLoanIcon = (loanType) => {
    const icons = {
      'Personal': '👤',
      'Home': '🏠',
      'Auto': '🚗',
      'Business': '💼',
      'Education': '🎓'
    };
    return icons[loanType] || '📄';
  };

  const filteredLoans = filter === 'All' 
    ? loans 
    : loans.filter(loan => loan.status === filter);

  const stats = {
    total: loans.length,
    pending: loans.filter(l => l.status === 'Pending').length,
    approved: loans.filter(l => l.status === 'Approved' || l.status === 'Disbursed').length,
    rejected: loans.filter(l => l.status === 'Rejected').length
  };

  if (loading) {
    return (
      <div className="loans-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="my-loans-page">
      <div className="container">
        <div className="page-header-top">
          <motion.div
            className="header-content"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>My Loan Applications</h1>
            <p>Track and manage all your loan applications</p>
          </motion.div>
          <Link to="/apply-loan" className="btn-primary">
            <FiPlus />
            New Application
          </Link>
        </div>

        {/* Stats */}
        <div className="loan-stats">
          <motion.div
            className="stat-item"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </motion.div>
          <motion.div
            className="stat-item"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <span className="stat-number">{stats.pending}</span>
            <span className="stat-label">Pending</span>
          </motion.div>
          <motion.div
            className="stat-item"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
          >
            <span className="stat-number">{stats.approved}</span>
            <span className="stat-label">Approved</span>
          </motion.div>
          <motion.div
            className="stat-item"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <span className="stat-number">{stats.rejected}</span>
            <span className="stat-label">Rejected</span>
          </motion.div>
        </div>

        {/* Filter */}
        <div className="filter-tabs">
          {['All', 'Pending', 'Approved', 'Disbursed', 'Rejected'].map(status => (
            <button
              key={status}
              className={`filter-tab ${filter === status ? 'active' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Loans List */}
        {filteredLoans.length > 0 ? (
          <div className="loans-list">
            {filteredLoans.map((loan, index) => (
              <motion.div
                key={loan._id}
                className="loan-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10 }}
              >
                <div className="loan-card-header">
                  <div className="loan-icon-section">
                    <div className="loan-icon-large">{getLoanIcon(loan.loanType)}</div>
                    <div className="loan-main-info">
                      <h3>{loan.loanType} Loan</h3>
                      <p className="loan-id">ID: {loan._id.slice(-8)}</p>
                    </div>
                  </div>
                  <div className={`status-badge ${getStatusBadgeClass(loan.status)}`}>
                    {getStatusIcon(loan.status)}
                    <span>{loan.status}</span>
                  </div>
                </div>

                <div className="loan-details-grid">
                  <div className="detail-box">
                    <FiDollarSign className="detail-box-icon" />
                    <div>
                      <span className="detail-label">Loan Amount</span>
                      <span className="detail-value">₹{loan.amount.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="detail-box">
                    <FiDollarSign className="detail-box-icon" />
                    <div>
                      <span className="detail-label">Monthly Payment</span>
                      <span className="detail-value">₹{loan.monthlyPayment.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="detail-box">
                    <FiCalendar className="detail-box-icon" />
                    <div>
                      <span className="detail-label">Tenure</span>
                      <span className="detail-value">{loan.tenure} years</span>
                    </div>
                  </div>

                  <div className="detail-box">
                    <FiFileText className="detail-box-icon" />
                    <div>
                      <span className="detail-label">Interest Rate</span>
                      <span className="detail-value">{loan.interestRate}%</span>
                    </div>
                  </div>
                </div>

                <div className="loan-footer">
                  <p className="loan-date">
                    Applied: {new Date(loan.applicationDate).toLocaleDateString()}
                  </p>
                  {loan.purpose && (
                    <p className="loan-purpose">Purpose: {loan.purpose}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="empty-icon">📋</div>
            <h3>No loans found</h3>
            <p>Get started by applying for your first loan</p>
            <Link to="/apply-loan" className="btn-primary">
              Apply Now
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MyLoans;

