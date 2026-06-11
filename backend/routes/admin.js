const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const Order = require('../models/Order');
const Product = require('../models/Product');

// Verify admin password
router.post('/login', (req, res) => {
  const { password } = req.body;
  if (password === process.env.ADMIN_PASSWORD) {
    res.json({ success: true });
  } else {
    res.status(401).json({ message: 'Invalid password' });
  }
});

// Dashboard stats
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const [totalOrders, totalProducts, orders] = await Promise.all([
      Order.countDocuments(),
      Product.countDocuments(),
      Order.find().select('total status'),
    ]);
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    res.json({ totalOrders, totalProducts, totalRevenue, pendingOrders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
