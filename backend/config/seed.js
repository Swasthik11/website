const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });

const User        = require('../models/User');
const Stats       = require('../models/Stats');
const Team        = require('../models/Team');
const Testimonial = require('../models/Testimonial');
const Cluster     = require('../models/Cluster');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/inunity';

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('🌱 Connected to MongoDB — seeding...');

  // ── Admin user ──────────────────────────────────────────
  await User.deleteMany({});
  await User.create({
    name: 'InUnity Admin',
    email: process.env.ADMIN_EMAIL || 'admin@inunity.in',
    password: process.env.ADMIN_PASSWORD || 'Admin@1234',
    role: 'admin',
  });
  console.log('✅ Admin user created');

  // ── Stats ────────────────────────────────────────────────
  await Stats.deleteMany({});
  await Stats.insertMany([
    { key: 'regions',      label: 'Regions Activated',         value: '20',    suffix: '+',  icon: '🗺️',  order: 1 },
    { key: 'campuses',     label: 'Campuses Engaged',          value: '50',    suffix: '+',  icon: '🏫',  order: 2 },
    { key: 'projects',     label: 'Innovation Projects',       value: '150',   suffix: '+',  icon: '💡',  order: 3 },
    { key: 'students',     label: 'Students Impacted',         value: '30,000',suffix: '+',  icon: '🎓',  order: 4 },
    { key: 'challenges',   label: 'Community Challenges Solved',value: '120',  suffix: '+',  icon: '🏆',  order: 5 },
    { key: 'collabs',      label: 'Regional Collaborations',   value: '15',    suffix: '',   icon: '🤝',  order: 6 },
  ]);
  console.log('✅ Stats seeded');

  // ── Team ─────────────────────────────────────────────────
  await Team.deleteMany({});
  await Team.insertMany([
    { name: 'Arjun Shetty',    role: 'Founder & CEO',           bio: 'Serial entrepreneur passionate about grassroots innovation in India.',  image: '/images/team/team1.jpg', order: 1 },
    { name: 'Priya Nair',      role: 'Co-Founder & COO',        bio: 'Educator and community builder with 10+ years in institutional development.', image: '/images/team/team2.jpg', order: 2 },
    { name: 'Ravi Kumar',      role: 'Head of Cluster Programs', bio: 'Systems thinker driving regional innovation ecosystems across Karnataka.', image: '/images/team/team3.jpg', order: 3 },
    { name: 'Deepa Menon',     role: 'Head of Inpulse',         bio: 'Data scientist building intelligence layers for student development.',    image: '/images/team/team4.jpg', order: 4 },
    { name: 'Kiran Bhat',      role: 'CSR Partnerships Lead',   bio: 'Bridging corporate intent and community impact through strategic CSR.',   image: '/images/team/team5.jpg', order: 5 },
    { name: 'Ananya Rao',      role: 'Design & Brand Lead',     bio: 'Creative director crafting InUnity\'s visual identity and storytelling.', image: '/images/team/team6.jpg', order: 6 },
  ]);
  console.log('✅ Team seeded');

  // ── Testimonials ─────────────────────────────────────────
  await Testimonial.deleteMany({});
  await Testimonial.insertMany([
    {
      name: 'Arun Kumar', role: 'CSR Head', organization: 'Tech Corp India',
      quote: 'InUnity created something we rarely see — students who don\'t just learn theory but go out and solve real problems in their communities. The impact is tangible.',
      image: '/images/testimonials/t1.jpg', rating: 5, order: 1,
    },
    {
      name: 'Dr. Sunita Patel', role: 'Principal', organization: 'Engineering College, Mangalore',
      quote: 'Our campus transformed after partnering with InUnity. The innovation lab brought energy, purpose, and visibility we hadn\'t achieved in years of traditional programs.',
      image: '/images/testimonials/t2.jpg', rating: 5, order: 2,
    },
    {
      name: 'Riya Vishwas', role: 'Student Innovator', organization: 'Mangalore University',
      quote: 'I built my first MVP with InUnity\'s cluster program. Today that project runs in 3 villages. I never thought a student could have this kind of impact.',
      image: '/images/testimonials/t3.jpg', rating: 5, order: 3,
    },
    {
      name: 'Vikram Hegde', role: 'MSME Owner', organization: 'Udupi Agritech',
      quote: 'The students InUnity sent us weren\'t just interns — they were problem solvers. They redesigned our supply chain and saved us lakhs in costs.',
      image: '/images/testimonials/t4.jpg', rating: 5, order: 4,
    },
  ]);
  console.log('✅ Testimonials seeded');

  // ── Clusters ─────────────────────────────────────────────
  await Cluster.deleteMany({});
  await Cluster.insertMany([
    { regionName: 'Mangalore',  state: 'Karnataka', description: 'Coastal Karnataka\'s flagship innovation cluster focusing on fisheries, tourism, and agri-tech.', institutions: 8, students: 3200, projects: 24, image: '/images/cluster/mangalore.jpg',  status: 'active' },
    { regionName: 'Udupi',      state: 'Karnataka', description: 'Connecting temple-city institutions with sustainable rural development and social enterprises.', institutions: 5, students: 1800, projects: 14, image: '/images/cluster/udupi.jpg',     status: 'active' },
    { regionName: 'Mysuru',     state: 'Karnataka', description: 'Heritage and tech innovation cluster linking engineering colleges with MSME clusters.', institutions: 10, students: 4500, projects: 32, image: '/images/cluster/mysuru.jpg',    status: 'active' },
    { regionName: 'Hubli-Dharwad', state: 'Karnataka', description: 'North Karnataka cluster focused on manufacturing innovation and startup mentorship.', institutions: 7, students: 2800, projects: 18, image: '/images/cluster/hubli.jpg',    status: 'active' },
    { regionName: 'Belagavi',   state: 'Karnataka', description: 'Cross-border innovation cluster at the Maharashtra-Karnataka boundary driving agri-innovation.', institutions: 6, students: 2100, projects: 12, image: '/images/cluster/belagavi.jpg', status: 'active' },
    { regionName: 'Bengaluru',  state: 'Karnataka', description: 'Urban innovation hub connecting peripheral institutions with Bengaluru\'s startup ecosystem.', institutions: 15, students: 8000, projects: 48, image: '/images/cluster/bengaluru.jpg', status: 'active' },
  ]);
  console.log('✅ Clusters seeded');

  console.log('\n🎉 Database seeded successfully!');
  console.log(`📧 Admin: ${process.env.ADMIN_EMAIL || 'admin@inunity.in'}`);
  console.log(`🔑 Password: ${process.env.ADMIN_PASSWORD || 'Admin@1234'}`);
  await mongoose.disconnect();
}

seed().catch(err => { console.error(err); process.exit(1); });
