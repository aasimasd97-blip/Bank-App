const AccountService = require('../services/AccountService');
const Account = require('../models/Account');

const getBalance = async (req, res, next) => {
  try {
    const { accountId } = req.params;

    const accountBalance = await AccountService.getBalance(accountId);

    res.status(200).json({
      success: true,
      data: accountBalance
    });
  } catch (error) {
    next(error);
  }
};

const getUserAccounts = async (req, res, next) => {
  try {
    const accounts = await AccountService.getUserAccounts(req.user._id);

    res.status(200).json({
      success: true,
      data: accounts
    });
  } catch (error) {
    next(error);
  }
};

const getAccountDetails = async (req, res, next) => {
  try {
    const { accountId } = req.params;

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

    const details = await AccountService.getAccountDetails(accountId);

    res.status(200).json({
      success: true,
      data: details
    });
  } catch (error) {
    next(error);
  }
};

const createAccount = async (req, res, next) => {
  try {
    const { type } = req.body;

    const account = await AccountService.createAccount({
      userId: req.user._id,
      type: type || 'SAVINGS'
    });

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: account
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBalance,
  getUserAccounts,
  getAccountDetails,
  createAccount
};
