
const express = require('express');
const Razorpay = require('razorpay');



const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,       
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create order API
exports.Payments =async(req,res) => {
  const { amount, currency } = req.body;
  try {
    const options = {
      amount: amount * 100, 
      currency,
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    res.status(200).json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}


