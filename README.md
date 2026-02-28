# InUnity — MEAN Stack Website

> **Empowering India's Innovation Clusters**  
> A full-stack MEAN (MongoDB · Express · Angular-less Vanilla JS · Node.js) web application.

---

## 📁 Project Structure

```
inunity/
├── backend/
│   ├── config/
│   │   └── seed.js              # DB seed script (run once)
│   ├── middleware/
│   │   ├── auth.js              # JWT protect + admin guard
│   │   └── upload.js            # Multer image upload handler
│   ├── models/
│   │   ├── User.js              # Admin user model
│   │   ├── Contact.js           # Contact form submissions
│   │   ├── Newsletter.js        # Email subscribers
│   │   ├── Stats.js             # Impact counters
│   │   ├── Team.js              # Team members
│   │   ├── Testimonial.js       # Testimonials
│   │   └── Cluster.js           # Regional clusters
│   ├── routes/
│   │   ├── auth.js              # POST /login, GET /me
│   │   ├── contact.js           # Contact CRUD
│   │   ├── stats.js             # Stats read/write
│   │   ├── team.js              # Team CRUD + image upload
│   │   ├── testimonials.js      # Testimonials CRUD + upload
│   │   ├── cluster.js           # Cluster CRUD + upload
│   │   └── newsletter.js        # Subscribe / list
│   └── server.js                # Express entry point
│
├── frontend/
│   └── public/
│       ├── index.html           # Main website (single page)
│       ├── admin.html           # Admin dashboard
│       ├── css/
│       │   └── style.css        # All styles (dark theme)
│       ├── js/
│       │   └── app.js           # Frontend JS (API calls, render)
│       └── images/              # ← ADD YOUR IMAGES HERE
│           ├── hero/            # hero-bg.jpg
│           ├── about/           # about.jpg
│           ├── cluster/         # mangalore.jpg, mysuru.jpg, etc.
│           ├── team/            # team1.jpg … team6.jpg, default.jpg
│           ├── testimonials/    # t1.jpg … t4.jpg, default.jpg
│           └── favicon.png
│
├── uploads/                     # Auto-created on upload
├── .env.example                 # Copy to .env and fill values
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** ≥ 16
- **MongoDB** running locally (`mongod`) or MongoDB Atlas URI

### 2. Install dependencies

```bash
cd inunity
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
# Edit .env with your MongoDB URI and other values
```

`.env` values:
| Key | Value |
|-----|-------|
| `MONGO_URI` | `mongodb://localhost:27017/inunity` |
| `JWT_SECRET` | Any long random string |
| `ADMIN_EMAIL` | Your admin email |
| `ADMIN_PASSWORD` | Secure password |
| `PORT` | `5000` (default) |

### 4. Seed the database

```bash
npm run seed
```

This creates:
- Admin user account
- 6 impact stats
- 6 team members
- 4 testimonials
- 6 cluster regions

### 5. Start the server

```bash
# Production
npm start

# Development (auto-restart)
npm run dev
```

Open **http://localhost:5000** in your browser.

---

## 🖼️ Adding Images

Place your images in `frontend/public/images/` following this naming:

| Folder | Files | Used For |
|--------|-------|----------|
| `team/` | `team1.jpg` → `team6.jpg`, `default.jpg` | Team member photos |
| `testimonials/` | `t1.jpg` → `t4.jpg`, `default.jpg` | Testimonial avatars |
| `cluster/` | `mangalore.jpg`, `mysuru.jpg`, `udupi.jpg`, `hubli.jpg`, `belagavi.jpg`, `bengaluru.jpg`, `default.jpg` | Cluster region cards |
| `hero/` | `hero-bg.jpg` | Optional hero background |
| `/` | `favicon.png` | Browser tab icon |

**Recommended image sizes:**
- Team photos: **400×400px** (square, face-centered)
- Testimonial avatars: **200×200px** (square)
- Cluster cards: **800×500px** (landscape)
- Hero: **1920×1080px**

---

## 🔌 API Reference

### Public Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/stats` | Get all impact stats |
| `GET` | `/api/team` | Get all team members |
| `GET` | `/api/testimonials` | Get all testimonials |
| `GET` | `/api/cluster` | Get all clusters |
| `POST` | `/api/contact` | Submit contact form |
| `POST` | `/api/newsletter/subscribe` | Subscribe to newsletter |

### Admin Endpoints (JWT required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/login` | Login, returns JWT |
| `GET` | `/api/auth/me` | Get current user |
| `GET` | `/api/contact` | List all contacts |
| `DELETE` | `/api/contact/:id` | Delete contact |
| `POST` | `/api/cluster` | Add cluster (multipart) |
| `PUT` | `/api/cluster/:id` | Update cluster |
| `DELETE` | `/api/cluster/:id` | Delete cluster |
| `POST` | `/api/team` | Add team member (multipart) |
| `PUT` | `/api/team/:id` | Update team member |
| `DELETE` | `/api/team/:id` | Delete team member |
| `POST` | `/api/testimonials` | Add testimonial (multipart) |
| `PUT` | `/api/testimonials/:id` | Update testimonial |
| `DELETE` | `/api/testimonials/:id` | Delete testimonial |
| `PUT` | `/api/stats/:key` | Update a stat value |
| `GET` | `/api/newsletter` | List subscribers |

---

## 🔐 Admin Panel

Visit **http://localhost:5000/admin.html**

Default credentials (from `.env` or seed):
- Email: `admin@inunity.in`
- Password: `Admin@1234`

Admin features:
- View & delete contact form submissions
- Manage clusters with image upload
- Manage team members with photo upload
- Manage testimonials with photo upload
- View newsletter subscribers

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **M** — Database | MongoDB + Mongoose |
| **E** — Backend | Express.js + Helmet + CORS + Rate Limiter |
| **A** — Frontend | Vanilla JS (no framework, lightweight) |
| **N** — Runtime | Node.js |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| File Uploads | Multer (local disk storage) |
| Styling | Custom CSS (dark theme, no framework) |

---

## 📦 Production Deployment

### MongoDB Atlas

Update `.env`:
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/inunity
```

### Environment variables for production
```
NODE_ENV=production
JWT_SECRET=<long-random-string>
```

### PM2 (process manager)
```bash
npm install -g pm2
pm2 start backend/server.js --name inunity
pm2 save
pm2 startup
```

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m 'Add my feature'`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request

---

© 2025 InUnity. All Rights Reserved.
