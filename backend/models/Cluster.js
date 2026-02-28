const mongoose = require('mongoose');

const clusterSchema = new mongoose.Schema({
  regionName:   { type: String, required: true },
  state:        { type: String, required: true },
  description:  { type: String },
  institutions: { type: Number, default: 0 },
  students:     { type: Number, default: 0 },
  projects:     { type: Number, default: 0 },
  image:        { type: String, default: '/images/cluster/default.jpg' },
  status:       { type: String, enum: ['active', 'planned', 'completed'], default: 'active' },
  startDate:    { type: Date },
  createdAt:    { type: Date, default: Date.now },
});

module.exports = mongoose.model('Cluster', clusterSchema);
