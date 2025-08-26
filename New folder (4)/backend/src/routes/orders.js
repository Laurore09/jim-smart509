const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth(), async (req,res) => {
  const user = req.user;
  const { items, total } = req.body;
  const [order] = await db('orders').insert({ user_id: user.id, items: JSON.stringify(items), total, status: 'Reçu' }).returning('*');
  res.json(order);
});

router.get('/', auth(), async (req,res) => {
  const user = req.user;
  if(user.role==='admin'){
    const orders = await db('orders').select('*');
    return res.json(orders);
  }
  const orders = await db('orders').where({ user_id: user.id });
  res.json(orders);
});

module.exports = router;
