const mongoose = require('mongoose');

const statsSchema = new mongoose.Schema({
  key:       { type: String, required: true, unique: true },
  label:     { type: String, required: true },
  value:     { type: String, required: true },
  suffix:    { type: String, default: '' },
  icon:      { type: String, default: '📊' },
  order:     { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Stats', statsSchema);
