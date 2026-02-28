const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  role:       { type: String, required: true },
  bio:        { type: String },
  image:      { type: String, default: '/images/team/default.jpg' },
  linkedin:   { type: String },
  twitter:    { type: String },
  order:      { type: Number, default: 0 },
  active:     { type: Boolean, default: true },
  createdAt:  { type: Date, default: Date.now },
});

module.exports = mongoose.model('Team', teamSchema);
