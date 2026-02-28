#!/usr/bin/env node
/**
 * generate-placeholders.js
 * Creates SVG placeholder images for all required image slots.
 * Run: node generate-placeholders.js
 * Replace generated files with real images later.
 */

const fs   = require('fs');
const path = require('path');

const BASE = path.join(__dirname, 'frontend/public/images');

function makeSVG(text, bg = '#111', accent = '#F97316', w = 800, h = 500) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${bg}"/>
  <rect x="0" y="${h/2-1}" width="${w}" height="2" fill="${accent}" opacity="0.3"/>
  <text x="${w/2}" y="${h/2-16}" font-family="Inter,Arial,sans-serif" font-size="14"
        fill="${accent}" text-anchor="middle" font-weight="600">InUnity</text>
  <text x="${w/2}" y="${h/2+16}" font-family="Inter,Arial,sans-serif" font-size="12"
        fill="#6B7280" text-anchor="middle">${text}</text>
  <text x="${w/2}" y="${h/2+38}" font-family="Inter,Arial,sans-serif" font-size="11"
        fill="#374151" text-anchor="middle">Replace with real image (${w}×${h}px)</text>
</svg>`;
}

const images = [
  // [relative-path, label, bg, accent, width, height]
  ['favicon.png',                       'Favicon',           '#0D0D0D', '#F97316', 64,  64  ],
  ['hero/hero-bg.jpg',                  'Hero Background',   '#0D0D0D', '#F97316', 1920,1080],
  ['about/about.jpg',                   'About Us',          '#111',    '#F97316', 900, 600 ],
  ['team/default.jpg',                  'Team Default',      '#111',    '#F97316', 400, 400 ],
  ['team/team1.jpg',                    'Arjun Shetty',      '#111',    '#F97316', 400, 400 ],
  ['team/team2.jpg',                    'Priya Nair',        '#111',    '#F97316', 400, 400 ],
  ['team/team3.jpg',                    'Ravi Kumar',        '#111',    '#F97316', 400, 400 ],
  ['team/team4.jpg',                    'Deepa Menon',       '#111',    '#F97316', 400, 400 ],
  ['team/team5.jpg',                    'Kiran Bhat',        '#111',    '#F97316', 400, 400 ],
  ['team/team6.jpg',                    'Ananya Rao',        '#111',    '#F97316', 400, 400 ],
  ['testimonials/default.jpg',          'Testimonial Default','#111',   '#F97316', 200, 200 ],
  ['testimonials/t1.jpg',               'Arun Kumar',        '#111',    '#F97316', 200, 200 ],
  ['testimonials/t2.jpg',               'Dr. Sunita Patel',  '#111',    '#F97316', 200, 200 ],
  ['testimonials/t3.jpg',               'Riya Vishwas',      '#111',    '#F97316', 200, 200 ],
  ['testimonials/t4.jpg',               'Vikram Hegde',      '#111',    '#F97316', 200, 200 ],
  ['cluster/default.jpg',               'Cluster Default',   '#111',    '#F97316', 800, 500 ],
  ['cluster/mangalore.jpg',             'Mangalore',         '#0a1628', '#F97316', 800, 500 ],
  ['cluster/udupi.jpg',                 'Udupi',             '#0a1628', '#F97316', 800, 500 ],
  ['cluster/mysuru.jpg',                'Mysuru',            '#0a1628', '#F97316', 800, 500 ],
  ['cluster/hubli.jpg',                 'Hubli-Dharwad',     '#0a1628', '#F97316', 800, 500 ],
  ['cluster/belagavi.jpg',              'Belagavi',          '#0a1628', '#F97316', 800, 500 ],
  ['cluster/bengaluru.jpg',             'Bengaluru',         '#0a1628', '#F97316', 800, 500 ],
];

let created = 0;
images.forEach(([rel, label, bg, accent, w, h]) => {
  const fullPath = path.join(BASE, rel);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  // Always write as SVG regardless of extension (browser can render SVG with any extension)
  fs.writeFileSync(fullPath, makeSVG(label, bg, accent, w, h));
  console.log(`✅  Created: images/${rel}`);
  created++;
});

// Also create uploads directories
const uploadDirs = ['uploads/team', 'uploads/cluster', 'uploads/testimonials', 'uploads/misc'];
uploadDirs.forEach(d => {
  fs.mkdirSync(path.join(__dirname, d), { recursive: true });
  console.log(`📁  Created: ${d}/`);
});

console.log(`\n🎉  Done! ${created} placeholder images created.`);
console.log('📌  Replace each SVG placeholder with a real photo to go live.\n');
