import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiDollarSign, FiFileText, FiBriefcase, FiPhone } from 'react-icons/fi';
import '../styles/ApplyLoan.css';

const ApplyLoan = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    loanType: 'Personal',
    amount: '',
    tenure: '5',
    purpose: '',
    employmentStatus: '',
    annualIncome: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/api/loans', {
        ...formData,
        userId: user.id
      }, {
        headers: { 'user-id': user.id }
      });

      if (response.data) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/my-loans');
        }, 2000);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Error submitting loan application');
    } finally {
      setLoading(false);
    }
  };

  const loanTypes = ['Personal', 'Home', 'Auto', 'Business', 'Education'];
  const employmentStatuses = ['Employed', 'Self-Employed', 'Business Owner', 'Student', 'Unemployed'];

  if (success) {
    return (
      <motion.div
        className="success-screen"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="success-icon">✅</div>
        <h2>Application Submitted!</h2>
        <p>Your loan application has been received and is under review.</p>
      </motion.div>
    );
  }

  return (
    <div className="apply-loan-page">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Apply for a Loan</h1>
          <p>Fill in the details below to submit your application</p>
        </motion.div>

        <motion.div
          className="apply-form-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="apply-form glass">
            <form onSubmit={handleSubmit}>
              {error && (
                <motion.div
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {error}
                </motion.div>
              )}

              <div className="form-group">
                <label>
                  <FiFileText />
                  Loan Type
                </label>
                <select
                  name="loanType"
                  value={formData.loanType}
                  onChange={handleChange}
                  required
                >
                  {loanTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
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
                    Loan Tenure (years)
                  </label>
                  <input
                    type="number"
                    name="tenure"
                    value={formData.tenure}
                    onChange={handleChange}
                    required
                    min="1"
                    max="30"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>
                  <FiBriefcase />
                  Employment Status
                </label>
                <select
                  name="employmentStatus"
                  value={formData.employmentStatus}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select status</option>
                  {employmentStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>
                  <FiDollarSign />
                  Annual Income (₹)
                </label>
                <input
                  type="number"
                  name="annualIncome"
                  value={formData.annualIncome}
                  onChange={handleChange}
                  placeholder="e.g., 75000"
                  required
                  min="0"
                />
              </div>

              <div className="form-group">
                <label>
                  Loan Purpose
                </label>
                <textarea
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  placeholder="Describe the purpose of your loan..."
                  required
                  rows="4"
                />
              </div>

              <button
                type="submit"
                className="btn-primary btn-block"
                disabled={loading}
              >
                {loading ? (
                  <div className="spinner-small"></div>
                ) : (
                  'Submit Application'
                )}
              </button>
            </form>
          </div>

          {/* Info Card */}
          <motion.div
            className="info-card glass"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3>What to Expect</h3>
            <ul>
              <li>
                <span className="bullet">✓</span>
                Quick review within 24-48 hours
              </li>
              <li>
                <span className="bullet">✓</span>
                Instant decision on approval
              </li>
              <li>
                <span className="bullet">✓</span>
                Competitive interest rates
              </li>
              <li>
                <span className="bullet">✓</span>
                Flexible repayment options
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ApplyLoan;

