const Account = require('../models/Account');
const { generateAccountNumber } = require('../utils/accountNumberGenerator');
const AppError = require('../utils/AppError');

class AccountService {
  static async createAccount({ userId, type = 'SAVINGS' }) {
    const accountNumber = generateAccountNumber();

    const account = await Account.create({
      accountNumber,
      type,
      user: userId,
      balance: 0
    });

    return account;
  }

  static async getBalance(accountId) {
    const account = await Account.findById(accountId);

    if (!account) {
      throw new AppError('Account not found', 404);
    }

    return {
      accountNumber: account.accountNumber,
      balance: account.balance,
      type: account.type,
      isActive: account.isActive
    };
  }

  static async getAccountByNumber(accountNumber) {
    const account = await Account.findOne({ accountNumber });

    if (!account) {
      throw new AppError('Account not found', 404);
    }

    return account;
  }

  static async getUserAccounts(userId) {
    const accounts = await Account.find({ user: userId }).select(
      'accountNumber balance type isActive createdAt'
    );

    return accounts;
  }

  static async getAccountDetails(accountId) {
    const account = await Account.findById(accountId).populate(
      'user',
      'name email'
    );

    if (!account) {
      throw new AppError('Account not found', 404);
    }

    return account;
  }

  static async resetDailyWithdrawalLimit(accountId) {
    const account = await Account.findById(accountId);

    if (!account) {
      throw new AppError('Account not found', 404);
    }

    const now = new Date();
    const lastReset = new Date(account.lastWithdrawalReset);

    // Check if it's a new day
    if (
      now.getDate() !== lastReset.getDate() ||
      now.getMonth() !== lastReset.getMonth() ||
      now.getFullYear() !== lastReset.getFullYear()
    ) {
      account.dailyWithdrawnAmount = 0;
      account.lastWithdrawalReset = now;
      await account.save();
    }

    return account;
  }
}

module.exports = AccountService;
