const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Simple single-admin login (credentials from .env)
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (email !== adminEmail) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  // For simplicity, plain password comparison (hash it for production)
  const isMatch = password === adminPassword;
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const token = jwt.sign({ email: adminEmail, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, message: 'Login successful' });
});

module.exports = router;
