const express = require('express');
const { auth } = require('../middleware/authMiddleware');
const accountController = require('../controllers/accountController');

const router = express.Router();

// Protect all account routes
router.use(auth);

router.get('/', accountController.getUserAccounts);

router.post('/create', accountController.createAccount);

router.get('/:accountId/balance', accountController.getBalance);

router.get('/:accountId/details', accountController.getAccountDetails);

module.exports = router;
