/**
 * fix-images.js — run from inside the inunity/ folder
 * node fix-images.js
 */
const mongoose = require('mongoose');
const path     = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/inunity';

const Cluster = mongoose.model('Cluster', new mongoose.Schema({
  regionName: String, state: String, image: String,
  description: String, institutions: Number, students: Number,
  projects: Number, status: String
}));
const Team = mongoose.model('Team', new mongoose.Schema({
  name: String, role: String, image: String, bio: String,
  linkedin: String, twitter: String, order: Number, active: Boolean
}));
const Testimonial = mongoose.model('Testimonial', new mongoose.Schema({
  name: String, role: String, organization: String,
  quote: String, image: String, rating: Number, active: Boolean, order: Number
}));

const clusterImages = {
  'Mangalore':     '/images/cluster/mangalore.jpg',
  'Udupi':         '/images/cluster/udupi.jpg',
  'Mysuru':        '/images/cluster/mysuru.jpg',
  'Hubli-Dharwad': '/images/cluster/hubli.jpg',
  'Belagavi':      '/images/cluster/belagavi.jpg',
  'Bengaluru':     '/images/cluster/bengaluru.jpg',
};
const teamImages = {
  'Arjun Shetty': '/images/team/team1.jpg',
  'Priya Nair':   '/images/team/team2.jpg',
  'Ravi Kumar':   '/images/team/team3.jpg',
  'Deepa Menon':  '/images/team/team4.jpg',
  'Kiran Bhat':   '/images/team/team5.jpg',
  'Ananya Rao':   '/images/team/team6.jpg',
};
const testimonialImages = {
  'Arun Kumar':       '/images/testimonials/t1.jpg',
  'Dr. Sunita Patel': '/images/testimonials/t2.jpg',
  'Riya Vishwas':     '/images/testimonials/t3.jpg',
  'Vikram Hegde':     '/images/testimonials/t4.jpg',
};

async function fix() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected\n');

  for (const [name, img] of Object.entries(clusterImages)) {
    const r = await Cluster.findOneAndUpdate({ regionName: name }, { image: img }, { new: true });
    console.log(r ? 'Cluster fixed: ' + name : 'Cluster not found: ' + name);
  }
  for (const [name, img] of Object.entries(teamImages)) {
    const r = await Team.findOneAndUpdate({ name }, { image: img }, { new: true });
    console.log(r ? 'Team fixed: ' + name : 'Team not found: ' + name);
  }
  for (const [name, img] of Object.entries(testimonialImages)) {
    const r = await Testimonial.findOneAndUpdate({ name }, { image: img }, { new: true });
    console.log(r ? 'Testimonial fixed: ' + name : 'Testimonial not found: ' + name);
  }

  console.log('\nDone! Now run: npm start');
  await mongoose.disconnect();
}

fix().catch(e => { console.error(e.message); process.exit(1); });