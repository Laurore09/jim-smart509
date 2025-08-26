const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth(), async (req,res) => {
  const user = req.user;
  const { description } = req.body;
  const [r] = await db('repairs').insert({ user_id: user.id, description, status: 'Reçu' }).returning('*');
  res.json(r);
});

router.get('/', auth(), async (req,res) => {
  const user = req.user;
  if(user.role==='admin'){
    const all = await db('repairs').select('*');
    return res.json(all);
  }
  const my = await db('repairs').where({ user_id: user.id });
  res.json(my);
});

module.exports = router;
