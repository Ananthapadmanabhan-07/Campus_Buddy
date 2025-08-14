const express = require('express');
const router = express.Router();

// Import the payment function
const PaymentController =require('../controller/PaymentController')

// Create a POST route at /create-order
router.post('/create-order', PaymentController.Payments);

// Export the router to use in index.js
module.exports = router;
