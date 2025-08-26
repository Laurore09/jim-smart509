const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || '');
const router = express.Router();

// Stripe PaymentIntent
router.post('/stripe/create-payment-intent', async (req,res) => {
  const { amount, currency = 'HTG', orderId } = req.body;
  try{
    const intent = await stripe.paymentIntents.create({
      amount: amount,
      currency: 'usd',
      metadata: { orderId }
    });
    res.json({ clientSecret: intent.client_secret });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// MonCash placeholder
router.post('/moncash/create-payment', async (req,res) => {
  res.json({ message: 'MonCash integration placeholder - implement with keys' });
});

module.exports = router;
