const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const OTP = require('../models/OTP');
const { body, validationResult } = require('express-validator');

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '30d'
  });
};

// @route   POST /api/auth/send-otp
// @desc    Send OTP to email for login or registration
// @access  Public
router.post('/send-otp', [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('type').isIn(['login', 'register']).withMessage('Type must be login or register')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, type } = req.body;

    // For registration, check if user already exists
    if (type === 'register') {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists with this email' });
      }
    }

    // For login, check if user exists
    if (type === 'login') {
      const existingUser = await User.findOne({ email });
      if (!existingUser) {
        return res.status(404).json({ message: 'User not found with this email' });
      }
    }

    // Generate OTP
    const otpCode = OTP.generateOTP();

    // Delete any existing OTPs for this email and type
    await OTP.deleteMany({ email, type });

    // Save new OTP
    const otp = new OTP({
      email,
      code: otpCode,
      type
    });

    await otp.save();

    // In production, send email with OTP here
    // For now, we'll return it (for development/testing only)
    console.log(`OTP for ${email} (${type}): ${otpCode}`);

    res.json({
      message: 'OTP sent successfully',
      // Remove this in production - only for development
      otp: process.env.NODE_ENV === 'development' ? otpCode : undefined
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error sending OTP' });
  }
});

// @route   POST /api/auth/verify-otp
// @desc    Verify OTP for login or registration
// @access  Public
router.post('/verify-otp', [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('code').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits'),
  body('type').isIn(['login', 'register']).withMessage('Type must be login or register')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, code, type } = req.body;

    // Find valid OTP
    const otp = await OTP.findOne({
      email,
      code,
      type,
      verified: false,
      expiresAt: { $gt: new Date() }
    });

    if (!otp) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Mark OTP as verified
    otp.verified = true;
    await otp.save();

    // For login, generate token
    if (type === 'login') {
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const token = generateToken(user._id);

      return res.json({
        message: 'OTP verified successfully',
        token,
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role
        }
      });
    }

    // For registration, return success (user will be created after password setup)
    res.json({
      message: 'OTP verified successfully. Please proceed with registration.',
      verified: true
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error verifying OTP' });
  }
});

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').trim().notEmpty().withMessage('Phone number is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { firstName, lastName, email, password, phone, dateOfBirth, useOTP, otpCode } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // If OTP is enabled, verify it
    if (useOTP) {
      const otp = await OTP.findOne({
        email,
        code: otpCode,
        type: 'register',
        verified: true
      });

      if (!otp) {
        return res.status(400).json({ message: 'Please verify OTP first' });
      }
    }

    // Create new user
    const user = new User({
      firstName,
      lastName,
      email,
      password,
      phone,
      dateOfBirth: dateOfBirth || new Date(),
      creditScore: Math.floor(Math.random() * 200) + 650 // Random credit score between 650-850
    });

    await user.save();

    const token = generateToken(user._id);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').optional()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, useOTP, otpCode } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // If OTP is enabled, verify it
    if (useOTP) {
      const otp = await OTP.findOne({
        email,
        code: otpCode,
        type: 'login',
        verified: true
      });

      if (!otp) {
        return res.status(400).json({ message: 'Invalid or unverified OTP' });
      }
    } else {
      // Normal password login
      if (!password) {
        return res.status(400).json({ message: 'Password is required' });
      }

      // Check password
      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

module.exports = router;

