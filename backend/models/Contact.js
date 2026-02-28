const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name:         { type: String, required: true, trim: true },
  organization: { type: String, trim: true },
  type:         { type: String, enum: ['Corporate', 'Institution', 'Accelerator', 'Other'], default: 'Other' },
  email:        { type: String, required: true, trim: true, lowercase: true },
  phone:        { type: String, trim: true },
  message:      { type: String, required: true },
  status:       { type: String, enum: ['new', 'read', 'replied'], default: 'new' },
  createdAt:    { type: Date, default: Date.now },
});

module.exports = mongoose.model('Contact', contactSchema);
