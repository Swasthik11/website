const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  role:         { type: String, required: true },
  organization: { type: String },
  quote:        { type: String, required: true },
  image:        { type: String, default: '/images/testimonials/default.jpg' },
  rating:       { type: Number, min: 1, max: 5, default: 5 },
  active:       { type: Boolean, default: true },
  order:        { type: Number, default: 0 },
  createdAt:    { type: Date, default: Date.now },
});

module.exports = mongoose.model('Testimonial', testimonialSchema);
