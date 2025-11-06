const express = require('express');
const router = express.Router();
const Loan = require('../models/Loan');
const User = require('../models/User');
const { body, validationResult } = require('express-validator');

// Middleware to get user ID from token (simplified version)
const getUserId = async (req, res, next) => {
  // In production, verify JWT token here
  // For now, accept userId from header or body
  req.userId = req.headers['user-id'] || req.body.userId;
  if (!req.userId) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  next();
};

// Calculate monthly payment using loan amortization formula
const calculateMonthlyPayment = (principal, annualRate, years) => {
  const monthlyRate = annualRate / 100 / 12;
  const numPayments = years * 12;
  
  if (monthlyRate === 0) {
    return principal / numPayments;
  }
  
  return principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
         (Math.pow(1 + monthlyRate, numPayments) - 1);
};

// @route   GET /api/loans
// @desc    Get all loan types and sample rates
// @access  Public
router.get('/types', async (req, res) => {
  try {
    const loanTypes = [
      {
        type: 'Personal',
        description: 'Unsecured personal loans for various purposes',
        minAmount: 1000,
        maxAmount: 50000,
        baseRate: 8.5,
        maxTenure: 5,
        features: ['Quick approval', 'Flexible terms', 'No collateral required']
      },
      {
        type: 'Home',
        description: 'Home loans for buying or renovating your home',
        minAmount: 50000,
        maxAmount: 5000000,
        baseRate: 6.5,
        maxTenure: 30,
        features: ['Low interest rates', 'Long tenure options', 'Tax benefits']
      },
      {
        type: 'Auto',
        description: 'Vehicle loans for new and used cars',
        minAmount: 5000,
        maxAmount: 500000,
        baseRate: 7.5,
        maxTenure: 7,
        features: ['Easy processing', 'Competitive rates', 'Quick disbursal']
      },
      {
        type: 'Business',
        description: 'Business loans for growth and expansion',
        minAmount: 100000,
        maxAmount: 10000000,
        baseRate: 10.5,
        maxTenure: 10,
        features: ['Higher loan amounts', 'Flexible repayment', 'Business support']
      },
      {
        type: 'Education',
        description: 'Education loans for students and courses',
        minAmount: 5000,
        maxAmount: 500000,
        baseRate: 7.0,
        maxTenure: 15,
        features: ['Moratorium period', 'Lower rates for students', 'Easy documentation']
      }
    ];

    res.json(loanTypes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/loans/compare
// @desc    Compare different loan options
// @access  Public
router.post('/compare', [
  body('amount').isNumeric().withMessage('Amount must be a number'),
  body('tenure').isNumeric().withMessage('Tenure must be a number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { amount, tenure, creditScore } = req.body;

    const loanTypes = await Loan.find({}).select('loanType').distinct('loanType');
    
    // Get rates from database or use defaults
    const rates = {
      'Personal': 8.5,
      'Home': 6.5,
      'Auto': 7.5,
      'Business': 10.5,
      'Education': 7.0
    };

    // Adjust rates based on credit score
    const adjustRateByCreditScore = (baseRate, creditScore) => {
      if (creditScore >= 750) return baseRate - 1.5;
      if (creditScore >= 700) return baseRate - 1.0;
      if (creditScore >= 650) return baseRate - 0.5;
      if (creditScore >= 600) return baseRate;
      return baseRate + 1.0;
    };

    const comparisons = Object.keys(rates).map(loanType => {
      const adjustedRate = adjustRateByCreditScore(rates[loanType], creditScore || 700);
      const monthlyPayment = calculateMonthlyPayment(amount, adjustedRate, tenure);
      const totalInterest = (monthlyPayment * tenure * 12) - amount;

      return {
        loanType,
        interestRate: adjustedRate,
        monthlyPayment: monthlyPayment.toFixed(2),
        totalAmount: (monthlyPayment * tenure * 12).toFixed(2),
        totalInterest: totalInterest.toFixed(2),
        amount,
        tenure
      };
    });

    res.json(comparisons);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/loans
// @desc    Apply for a loan
// @access  Private
router.post('/', getUserId, [
  body('loanType').notEmpty().withMessage('Loan type is required'),
  body('amount').isNumeric().withMessage('Amount must be a number'),
  body('tenure').isNumeric().withMessage('Tenure must be a number'),
  body('purpose').trim().notEmpty().withMessage('Purpose is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { loanType, amount, tenure, purpose, employmentStatus, annualIncome } = req.body;

    const rates = {
      'Personal': 8.5,
      'Home': 6.5,
      'Auto': 7.5,
      'Business': 10.5,
      'Education': 7.0
    };

    const baseRate = rates[loanType] || 8.5;
    
    // Adjust rate based on credit score
    let adjustedRate = baseRate;
    const creditScore = user.creditScore || 700;
    if (creditScore >= 750) adjustedRate -= 1.5;
    else if (creditScore >= 700) adjustedRate -= 1.0;
    else if (creditScore >= 650) adjustedRate -= 0.5;
    else if (creditScore < 600) adjustedRate += 1.0;

    const monthlyPayment = calculateMonthlyPayment(amount, adjustedRate, tenure);

    const loan = new Loan({
      userId: req.userId,
      loanType,
      amount,
      interestRate: adjustedRate,
      tenure,
      monthlyPayment,
      purpose,
      employmentStatus: employmentStatus || user.employmentStatus,
      annualIncome: annualIncome || user.annualIncome,
      creditScore
    });

    await loan.save();

    res.status(201).json({
      message: 'Loan application submitted successfully',
      loan: {
        id: loan._id,
        loanType: loan.loanType,
        amount: loan.amount,
        interestRate: loan.interestRate,
        tenure: loan.tenure,
        monthlyPayment: loan.monthlyPayment.toFixed(2),
        status: loan.status
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/loans/my-loans
// @desc    Get user's loans
// @access  Private
router.get('/my-loans', getUserId, async (req, res) => {
  try {
    const loans = await Loan.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(loans);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/loans/:id
// @desc    Get loan by ID
// @access  Private
router.get('/:id', getUserId, async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id);
    if (!loan) {
      return res.status(404).json({ message: 'Loan not found' });
    }

    if (loan.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(loan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

