const express = require('express');
const router  = express.Router();
const Cluster = require('../models/Cluster');
const upload  = require('../middleware/upload');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/cluster  — public
router.get('/', async (req, res) => {
  try {
    const clusters = await Cluster.find().sort({ createdAt: -1 });
    res.json({ success: true, data: clusters });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/cluster/:id
router.get('/:id', async (req, res) => {
  try {
    const cluster = await Cluster.findById(req.params.id);
    if (!cluster) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: cluster });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/cluster  — admin
router.post('/', protect, adminOnly, (req, res, next) => {
  req.uploadFolder = 'cluster';
  next();
}, upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = `/uploads/cluster/${req.file.filename}`;
    const cluster = await Cluster.create(data);
    res.status(201).json({ success: true, data: cluster });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/cluster/:id
router.put('/:id', protect, adminOnly, (req, res, next) => {
  req.uploadFolder = 'cluster';
  next();
}, upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = `/uploads/cluster/${req.file.filename}`;
    const cluster = await Cluster.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json({ success: true, data: cluster });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/cluster/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Cluster.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
