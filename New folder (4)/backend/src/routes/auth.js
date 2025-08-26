const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');
const router = express.Router();

// register
router.post('/register', async (req,res) => {
  const { name, email, phone, password } = req.body;
  if(!email || !password) return res.status(400).json({ message:'Email & password required' });
  const exists = await db('users').where({ email }).first();
  if(exists) return res.status(409).json({ message:'Email exists' });
  const hash = await bcrypt.hash(password, 10);
  const [user] = await db('users').insert({ name, email, phone, password: hash, role: 'client' }).returning(['id','name','email','role']);
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
  res.json({ user, token });
});

// login
router.post('/login', async (req,res) => {
  const { email, password } = req.body;
  const user = await db('users').where({ email }).first();
  if(!user) return res.status(401).json({ message:'Invalid' });
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(401).json({ message:'Invalid' });
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
  res.json({ user: { id:user.id, name:user.name, email:user.email, role:user.role }, token });
});

module.exports = router;
