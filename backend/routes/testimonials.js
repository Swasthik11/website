const express      = require('express');
const router       = express.Router();
const Testimonial  = require('../models/Testimonial');
const upload       = require('../middleware/upload');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/testimonials  — public
router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ active: true }).sort({ order: 1 });
    res.json({ success: true, data: testimonials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/testimonials  — admin
router.post('/', protect, adminOnly, (req, res, next) => {
  req.uploadFolder = 'testimonials';
  next();
}, upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = `/uploads/testimonials/${req.file.filename}`;
    const t = await Testimonial.create(data);
    res.status(201).json({ success: true, data: t });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/testimonials/:id
router.put('/:id', protect, adminOnly, (req, res, next) => {
  req.uploadFolder = 'testimonials';
  next();
}, upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = `/uploads/testimonials/${req.file.filename}`;
    const t = await Testimonial.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json({ success: true, data: t });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/testimonials/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
