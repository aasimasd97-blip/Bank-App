const TransactionService = require('../services/TransactionService');
const Account = require('../models/Account');

const transfer = async (req, res, next) => {
  try {
    const { accountId } = req.params;
    const { toAccountNumber, amount, description } = req.body;

    // Verify account belongs to user
    const fromAccount = await Account.findOne({
      _id: accountId,
      user: req.user._id
    });

    if (!fromAccount) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized to access this account'
      });
    }

    const result = await TransactionService.transfer({
      fromAccountId: accountId,
      toAccountNumber,
      amount,
      description
    });

    res.status(200).json({
      success: true,
      message: 'Transfer successful',
      data: result.transaction
    });
  } catch (error) {
    next(error);
  }
};

const deposit = async (req, res, next) => {
  try {
    const { accountId } = req.params;
    const { amount, description } = req.body;

    // Verify account belongs to user
    const account = await Account.findOne({
      _id: accountId,
      user: req.user._id
    });

    if (!account) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized to access this account'
      });
    }

    const result = await TransactionService.deposit({
      toAccountId: accountId,
      amount,
      description
    });

    res.status(200).json({
      success: true,
      message: 'Deposit successful',
      data: result.transaction
    });
  } catch (error) {
    next(error);
  }
};

const withdraw = async (req, res, next) => {
  try {
    const { accountId } = req.params;
    const { amount, description } = req.body;

    // Verify account belongs to user
    const account = await Account.findOne({
      _id: accountId,
      user: req.user._id
    });

    if (!account) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized to access this account'
      });
    }

    const result = await TransactionService.withdraw({
      fromAccountId: accountId,
      amount,
      description
    });

    res.status(200).json({
      success: true,
      message: 'Withdrawal successful',
      data: result.transaction
    });
  } catch (error) {
    next(error);
  }
};

const getTransactionHistory = async (req, res, next) => {
  try {
    const { accountId } = req.params;
    const { page = 1, limit = 10, type } = req.query;

    // Verify account belongs to user
    const account = await Account.findOne({
      _id: accountId,
      user: req.user._id
    });

    if (!account) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized to access this account'
      });
    }

    const result = await TransactionService.getTransactionHistory({
      accountId,
      page: parseInt(page),
      limit: parseInt(limit),
      type
    });

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  transfer,
  deposit,
  withdraw,
  getTransactionHistory
};
