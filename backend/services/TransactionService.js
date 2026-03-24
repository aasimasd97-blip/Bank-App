const Account = require('../models/Account');
const Transaction = require('../models/Transaction');
const AppError = require('../utils/AppError');
const AccountService = require('./AccountService');

class TransactionService {
  static async transfer({ fromAccountId, toAccountNumber, amount, description }) {
    // Validate amount
    if (amount <= 0) {
      throw new AppError('Amount must be greater than 0', 400);
    }

    // Get sender account
    const fromAccount = await Account.findById(fromAccountId);
    if (!fromAccount) {
      throw new AppError('Sender account not found', 404);
    }

    // Get receiver account
    const toAccount = await Account.findOne({ accountNumber: toAccountNumber });
    if (!toAccount) {
      throw new AppError('Recipient account not found', 404);
    }

    // Check if sender is not same as receiver
    if (fromAccountId.toString() === toAccount._id.toString()) {
      throw new AppError('Cannot transfer to the same account', 400);
    }

    // Check insufficient balance
    if (fromAccount.balance < amount) {
      throw new AppError('Insufficient balance', 400);
    }

    // Check daily withdrawal limit
    const resetAccount = await AccountService.resetDailyWithdrawalLimit(
      fromAccountId
    );
    const remainingLimit =
      resetAccount.dailyWithdrawalLimit - resetAccount.dailyWithdrawnAmount;

    if (amount > remainingLimit) {
      throw new AppError(
        `Daily withdrawal limit exceeded. Remaining limit: ${remainingLimit}`,
        400
      );
    }

    // Perform transaction (atomic operation)
    const session = await Account.startSession();
    session.startTransaction();

    try {
      // Debit sender
      fromAccount.balance -= amount;
      fromAccount.dailyWithdrawnAmount += amount;
      await fromAccount.save({ session });

      // Credit receiver
      toAccount.balance += amount;
      await toAccount.save({ session });

      // Create transaction record
      const transaction = await Transaction.create(
        [
          {
            fromAccount: fromAccountId,
            toAccount: toAccount._id,
            amount,
            type: 'TRANSFER',
            status: 'SUCCESS',
            description: description || `Transfer to ${toAccountNumber}`
          }
        ],
        { session }
      );

      await session.commitTransaction();

      return {
        transaction: transaction[0],
        fromBalance: fromAccount.balance,
        toBalance: toAccount.balance
      };
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }

  static async deposit({ toAccountId, amount, description }) {
    if (amount <= 0) {
      throw new AppError('Amount must be greater than 0', 400);
    }

    const account = await Account.findById(toAccountId);
    if (!account) {
      throw new AppError('Account not found', 404);
    }

    const session = await Account.startSession();
    session.startTransaction();

    try {
      account.balance += amount;
      await account.save({ session });

      const transaction = await Transaction.create(
        [
          {
            toAccount: toAccountId,
            amount,
            type: 'DEPOSIT',
            status: 'SUCCESS',
            description: description || 'Deposit'
          }
        ],
        { session }
      );

      await session.commitTransaction();

      return {
        transaction: transaction[0],
        balance: account.balance
      };
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }

  static async withdraw({ fromAccountId, amount, description }) {
    if (amount <= 0) {
      throw new AppError('Amount must be greater than 0', 400);
    }

    const account = await Account.findById(fromAccountId);
    if (!account) {
      throw new AppError('Account not found', 404);
    }

    if (account.balance < amount) {
      throw new AppError('Insufficient balance', 400);
    }

    // Check daily withdrawal limit
    const resetAccount = await AccountService.resetDailyWithdrawalLimit(
      fromAccountId
    );
    const remainingLimit =
      resetAccount.dailyWithdrawalLimit - resetAccount.dailyWithdrawnAmount;

    if (amount > remainingLimit) {
      throw new AppError(
        `Daily withdrawal limit exceeded. Remaining limit: ${remainingLimit}`,
        400
      );
    }

    const session = await Account.startSession();
    session.startTransaction();

    try {
      account.balance -= amount;
      account.dailyWithdrawnAmount += amount;
      await account.save({ session });

      const transaction = await Transaction.create(
        [
          {
            toAccount: fromAccountId,
            amount,
            type: 'WITHDRAW',
            status: 'SUCCESS',
            description: description || 'Withdrawal'
          }
        ],
        { session }
      );

      await session.commitTransaction();

      return {
        transaction: transaction[0],
        balance: account.balance
      };
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }

  static async getTransactionHistory({
    accountId,
    page = 1,
    limit = 10,
    type = null
  }) {
    const query = {
      $or: [{ fromAccount: accountId }, { toAccount: accountId }]
    };

    if (type) {
      query.type = type;
    }

    const skip = (page - 1) * limit;

    const transactions = await Transaction.find(query)
      .populate('fromAccount', 'accountNumber')
      .populate('toAccount', 'accountNumber')
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Transaction.countDocuments(query);

    return {
      transactions,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    };
  }
}

module.exports = TransactionService;
