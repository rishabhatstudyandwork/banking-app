import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiPhone, FiLock, FiUserPlus, FiShield, FiRefreshCw } from 'react-icons/fi';
import '../styles/Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    otp: ''
  });
  const [useOTP, setUseOTP] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const { register, sendOTP, verifyOTP } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSendOTP = async () => {
    if (!formData.email) {
      setError('Please enter your email first');
      return;
    }

    if (!formData.firstName || !formData.lastName) {
      setError('Please enter your name first');
      return;
    }

    setOtpLoading(true);
    setError('');

    const result = await sendOTP(formData.email, 'register');

    if (result.success) {
      setOtpSent(true);
      setCountdown(60);
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // In development, show OTP in console
      if (result.otp) {
        console.log('OTP (development only):', result.otp);
      }
    } else {
      setError(result.message);
    }
    setOtpLoading(false);
  };

  const handleVerifyOTP = async () => {
    if (!formData.otp || formData.otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    setError('');

    const result = await verifyOTP(formData.email, formData.otp, 'register');

    if (result.success && result.verified) {
      setOtpVerified(true);
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (useOTP) {
      if (!otpSent) {
        await handleSendOTP();
        return;
      }
      
      if (!otpVerified) {
        await handleVerifyOTP();
        return;
      }
    }

    setLoading(true);

    const { confirmPassword, otp, ...registerData } = formData;
    const result = await register(registerData, useOTP, otpVerified ? formData.otp : '');

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const toggleAuthMethod = () => {
    setUseOTP(!useOTP);
    setOtpSent(false);
    setOtpVerified(false);
    setError('');
    setFormData({ ...formData, otp: '', password: '', confirmPassword: '' });
    setCountdown(0);
  };

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </div>
      <motion.div
        className="auth-container"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="auth-card glass">
          <motion.div
            className="auth-header"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="auth-icon">
              <FiUserPlus />
            </div>
            <h2>Create Account</h2>
            <p>Join us and start your financial journey</p>
          </motion.div>

          <div className="auth-method-toggle">
            <button
              type="button"
              className={`toggle-btn ${!useOTP ? 'active' : ''}`}
              onClick={toggleAuthMethod}
            >
              <FiLock /> Password
            </button>
            <button
              type="button"
              className={`toggle-btn ${useOTP ? 'active' : ''}`}
              onClick={toggleAuthMethod}
            >
              <FiShield /> OTP
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <motion.div
                className="error-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.div>
            )}

            <motion.div
              className="form-row"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="form-group">
                <div className="input-wrapper">
                  <FiUser className="input-icon" />
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="input-wrapper">
                  <FiUser className="input-icon" />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="form-group"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="input-wrapper">
                <FiMail className="input-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={otpVerified}
                />
              </div>
            </motion.div>

            <motion.div
              className="form-group"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="input-wrapper">
                <FiPhone className="input-icon" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </motion.div>

            <motion.div
              className="form-group"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="input-wrapper">
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </div>
            </motion.div>

            {useOTP && !otpSent && formData.email && (
              <motion.div
                className="form-group"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.65 }}
              >
                <motion.button
                  type="button"
                  className="btn-secondary btn-block"
                  onClick={handleSendOTP}
                  disabled={otpLoading || !formData.firstName || !formData.lastName}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {otpLoading ? (
                    <div className="spinner-small"></div>
                  ) : (
                    <>
                      Send OTP to Email
                      <FiRefreshCw />
                    </>
                  )}
                </motion.button>
                <p className="otp-hint">We'll send a 6-digit verification code to your email</p>
              </motion.div>
            )}

            {useOTP && otpSent && !otpVerified && (
              <motion.div
                className="form-group"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.65 }}
              >
                <div className="input-wrapper">
                  <FiShield className="input-icon" />
                  <input
                    type="text"
                    name="otp"
                    placeholder="Enter 6-digit OTP"
                    value={formData.otp}
                    onChange={handleChange}
                    maxLength={6}
                    pattern="[0-9]{6}"
                    required
                  />
                </div>
                <div className="otp-actions">
                  <button
                    type="button"
                    className="resend-otp-btn"
                    onClick={handleSendOTP}
                    disabled={countdown > 0 || otpLoading}
                  >
                    {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
                  </button>
                </div>
                {otpVerified && (
                  <p className="success-text">✓ Email verified successfully!</p>
                )}
              </motion.div>
            )}

            <motion.div
              className="form-row"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <div className="form-group">
                <div className="input-wrapper">
                  <FiLock className="input-icon" />
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="input-wrapper">
                  <FiLock className="input-icon" />
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </motion.div>

            <motion.button
              type="submit"
              className="btn-primary btn-block"
              disabled={loading || (useOTP && !otpSent && formData.email) || (useOTP && otpSent && !otpVerified)}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <div className="spinner-small"></div>
              ) : useOTP && !otpSent ? (
                'Send OTP'
              ) : useOTP && !otpVerified ? (
                'Verify OTP'
              ) : (
                <>
                  Sign Up
                  <FiUserPlus />
                </>
              )}
            </motion.button>
          </form>

          <motion.div
            className="auth-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <p>
              Already have an account?{' '}
              <Link to="/login">Sign In</Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;

