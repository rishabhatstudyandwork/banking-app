const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  loanType: {
    type: String,
    required: true,
    enum: ['Personal', 'Home', 'Auto', 'Business', 'Education']
  },
  amount: {
    type: Number,
    required: true,
    min: 1000
  },
  interestRate: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  tenure: {
    type: Number,
    required: true,
    min: 1
  },
  monthlyPayment: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected', 'Disbursed', 'Completed'],
    default: 'Pending'
  },
  applicationDate: {
    type: Date,
    default: Date.now
  },
  approvedDate: {
    type: Date
  },
  purpose: {
    type: String,
    required: true
  },
  employmentStatus: {
    type: String,
    required: true,
    enum: ['Employed', 'Self-Employed', 'Business Owner', 'Student', 'Unemployed']
  },
  annualIncome: {
    type: Number,
    required: true
  },
  creditScore: {
    type: Number,
    required: true,
    min: 300,
    max: 850
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Loan', loanSchema);

