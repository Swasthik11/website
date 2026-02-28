const express    = require('express');
const router     = express.Router();
const Newsletter = require('../models/Newsletter');
const { protect, adminOnly } = require('../middleware/auth');

// POST /api/newsletter/subscribe
router.post('/subscribe', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email required' });
    const existing = await Newsletter.findOne({ email });
    if (existing) return res.json({ success: true, message: 'Already subscribed!' });
    await Newsletter.create({ email });
    res.status(201).json({ success: true, message: 'Successfully subscribed!' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/newsletter  — admin: list all subscribers
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const subscribers = await Newsletter.find({ active: true }).sort({ createdAt: -1 });
    res.json({ success: true, data: subscribers, total: subscribers.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
