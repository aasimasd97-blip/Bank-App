const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema(
  {
    accountNumber: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    balance: {
      type: Number,
      default: 0,
      min: [0, 'Balance cannot be negative']
    },
    type: {
      type: String,
      enum: ['SAVINGS', 'CURRENT'],
      default: 'SAVINGS'
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    dailyWithdrawalLimit: {
      type: Number,
      default: 5000
    },
    dailyWithdrawnAmount: {
      type: Number,
      default: 0
    },
    lastWithdrawalReset: {
      type: Date,
      default: Date.now
    },
    isActive: {
      type: Boolean,
      default: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Account', accountSchema);
