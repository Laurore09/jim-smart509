const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req,res) => {
  const products = await db('products').select('*');
  res.json(products);
});

router.post('/', auth('admin'), async (req,res) => {
  const p = req.body;
  const [prod] = await db('products').insert(p).returning('*');
  res.json(prod);
});

router.put('/:id', auth('admin'), async (req,res) => {
  const id = req.params.id;
  await db('products').where({ id }).update(req.body);
  const prod = await db('products').where({ id }).first();
  res.json(prod);
});

router.get('/:id', async (req,res) => {
  const id = req.params.id;
  const prod = await db('products').where({ id }).first();
  res.json(prod);
});

module.exports = router;
