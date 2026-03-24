const express = require('express');
const {
  validateTransfer,
  handleValidationErrors
} = require('../middleware/validation');
const { auth } = require('../middleware/authMiddleware');
const transactionController = require('../controllers/transactionController');

const router = express.Router();

// Protect all transaction routes
router.use(auth);

router.post(
  '/:accountId/transfer',
  validateTransfer,
  handleValidationErrors,
  transactionController.transfer
);

router.post(
  '/:accountId/deposit',
  handleValidationErrors,
  transactionController.deposit
);

router.post(
  '/:accountId/withdraw',
  handleValidationErrors,
  transactionController.withdraw
);

router.get(
  '/:accountId/history',
  transactionController.getTransactionHistory
);

module.exports = router;
