const jwt = require('jsonwebtoken');
const db = require('../db');

function authMiddleware(requiredRole){
  return async (req,res,next) => {
    const auth = req.headers.authorization;
    if(!auth) return res.status(401).json({ message:'Missing token' });
    const token = auth.split(' ')[1];
    try{
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      const user = await db('users').where({ id: payload.sub }).first();
      if(!user) return res.status(401).json({ message:'User not found' });
      req.user = user;
      if(requiredRole && user.role !== requiredRole){
        return res.status(403).json({ message:'Forbidden' });
      }
      next();
    }catch(err){
      console.error(err);
      return res.status(401).json({ message:'Invalid token' });
    }
  };
}

module.exports = authMiddleware;
