const express = require('express');
const router  = express.Router();
const Stats   = require('../models/Stats');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/stats  — public
router.get('/', async (req, res) => {
  try {
    const stats = await Stats.find().sort({ order: 1 });
    res.json({ success: true, data: stats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/stats/:key  — update a stat value (admin)
router.put('/:key', protect, adminOnly, async (req, res) => {
  try {
    const stat = await Stats.findOneAndUpdate(
      { key: req.params.key },
      { ...req.body, updatedAt: Date.now() },
      { new: true, upsert: true }
    );
    res.json({ success: true, data: stat });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
