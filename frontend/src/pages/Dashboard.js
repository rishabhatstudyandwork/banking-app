import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { 
  FiDollarSign, 
  FiTrendingUp, 
  FiFileText, 
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
  FiArrowRight
} from 'react-icons/fi';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalLoans: 0,
    activeLoans: 0,
    totalAmount: 0,
    pendingLoans: 0
  });
  const [recentLoans, setRecentLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const userId = user?.id;
      if (!userId) return;

      const response = await axios.get('/api/loans/my-loans', {
        headers: { 'user-id': userId }
      });

      const loans = response.data;
      setRecentLoans(loans.slice(0, 5));

      const statsData = {
        totalLoans: loans.length,
        activeLoans: loans.filter(l => l.status === 'Approved' || l.status === 'Disbursed').length,
        totalAmount: loans.reduce((sum, loan) => sum + loan.amount, 0),
        pendingLoans: loans.filter(l => l.status === 'Pending').length
      };

      setStats(statsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
      case 'Disbursed':
        return '#059669';
      case 'Rejected':
        return '#dc2626';
      default:
        return '#d97706';
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="container">
        <motion.div
          className="dashboard-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Welcome back, {user?.firstName}!</h1>
          <p>Here's an overview of your loan applications</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <motion.div
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="stat-icon total">
              <FiFileText />
            </div>
            <div className="stat-content">
              <h3>{stats.totalLoans}</h3>
              <p>Total Loans</p>
            </div>
          </motion.div>

          <motion.div
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="stat-icon active">
              <FiTrendingUp />
            </div>
            <div className="stat-content">
              <h3>{stats.activeLoans}</h3>
              <p>Active Loans</p>
            </div>
          </motion.div>

          <motion.div
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="stat-icon amount">
              <FiDollarSign />
            </div>
            <div className="stat-content">
              <h3>₹{stats.totalAmount.toLocaleString()}</h3>
              <p>Total Amount</p>
            </div>
          </motion.div>

          <motion.div
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="stat-icon pending">
              <FiClock />
            </div>
            <div className="stat-content">
              <h3>{stats.pendingLoans}</h3>
              <p>Pending</p>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          className="quick-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/apply-loan" className="action-card apply">
              <div className="action-content">
                <h3>Apply for Loan</h3>
                <p>Start a new loan application</p>
              </div>
              <FiArrowRight className="action-icon" />
            </Link>

            <Link to="/compare-loans" className="action-card compare">
              <div className="action-content">
                <h3>Compare Loans</h3>
                <p>Compare different loan options</p>
              </div>
              <FiArrowRight className="action-icon" />
            </Link>

            <Link to="/my-loans" className="action-card view">
              <div className="action-content">
                <h3>View All Loans</h3>
                <p>See your complete loan history</p>
              </div>
              <FiArrowRight className="action-icon" />
            </Link>
          </div>
        </motion.div>

        {/* Recent Loans */}
        {recentLoans.length > 0 && (
          <motion.div
            className="recent-loans"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2>Recent Applications</h2>
            <div className="loans-list">
              {recentLoans.map((loan, index) => (
                <motion.div
                  key={loan._id}
                  className="loan-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <div className="loan-icon-wrapper">
                    {getStatusIcon(loan.status)}
                  </div>
                  <div className="loan-details">
                    <h3>{loan.loanType} Loan</h3>
                    <p>₹{loan.amount.toLocaleString()} • {loan.tenure} years</p>
                  </div>
                  <div className="loan-status">
                    <span
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(loan.status) }}
                    >
                      {loan.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

