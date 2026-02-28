const express = require('express');
const router  = express.Router();
const Team    = require('../models/Team');
const upload  = require('../middleware/upload');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/team  — public
router.get('/', async (req, res) => {
  try {
    const team = await Team.find({ active: true }).sort({ order: 1 });
    res.json({ success: true, data: team });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/team  — admin, with optional image
router.post('/', protect, adminOnly, (req, res, next) => {
  req.uploadFolder = 'team';
  next();
}, upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = `/uploads/team/${req.file.filename}`;
    const member = await Team.create(data);
    res.status(201).json({ success: true, data: member });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/team/:id  — admin update
router.put('/:id', protect, adminOnly, (req, res, next) => {
  req.uploadFolder = 'team';
  next();
}, upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = `/uploads/team/${req.file.filename}`;
    const member = await Team.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json({ success: true, data: member });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/team/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Team.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
