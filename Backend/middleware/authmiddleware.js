import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// User logged in hai ya nahi?
const protect = async (req, res, next) => {
  let token;

  // Cookie se token uthao
  token = req.cookies.jwt;

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      // User ka data request object mein daal do (password chhod kar)
      req.user = await User.findById(decoded.userId).select('-password');
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Kya user Admin hai?
const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as an admin' });
  }
};

export { protect, admin };