# ☀️ SolarCo — Premium Solar Company Website

A production-ready, full-stack solar company website with a complete admin panel.

**Tech Stack:** React 18 + Vite + Tailwind CSS + Node.js + Express + MongoDB

---

## 🚀 Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure Backend Environment
```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and settings
```

**Minimum required `.env`:**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/solar-website
JWT_SECRET=any_long_random_string_here
CLIENT_URL=http://localhost:5173
```

### 3. Configure Frontend Environment
```bash
cd frontend
cp .env.example .env
# Edit VITE_WHATSAPP_NUMBER if needed
```

### 4. Seed the Database
```bash
npm run seed
```
Creates admin user + default content.

### 5. Run Development Servers

**Terminal 1 — Backend:**
```bash
npm run dev:backend   # http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
npm run dev:frontend  # http://localhost:5173
```

---

## 🔐 Default Admin Login

| Field | Value |
|-------|-------|
| URL | `http://localhost:5173/admin/login` |
| Email | `admin@solarco.com` |
| Password | `Admin@123` |

> Change these in `backend/.env` before running seed.

---

## 📁 Project Structure

```
solar-website/
├── backend/
│   ├── config/          # db, cloudinary, scheduler, seed
│   ├── controllers/     # auth, leads, projects, certs, reviews, content, stats
│   ├── middleware/      # auth (JWT), rateLimiter
│   ├── models/          # User, Lead, Project, Certificate, Review, WebsiteContent
│   ├── routes/          # REST API routes
│   ├── uploads/         # Local image storage (fallback)
│   └── server.js
│
└── frontend/
    └── src/
        ├── components/
        │   ├── common/  # WhatsApp, Calculator, Stats, BeforeAfter, LeadForm
        │   └── layout/  # Navbar, Footer, AdminLayout, PublicLayout
        ├── context/     # AuthContext (JWT)
        ├── hooks/       # useFetch, useCountUp
        ├── pages/       # Home, About, Services, Projects, Certificates, Reviews, Contact
        │   └── admin/   # Login, Dashboard, Leads, Projects, Certs, Reviews, Content
        └── services/    # api.js (Axios)
```

---

## 🌐 API Reference

### Public
```
GET  /api/health
GET  /api/content?section=hero
GET  /api/projects?type=residential&featured=true
GET  /api/certificates
GET  /api/reviews?featured=true
POST /api/leads
```

### Admin (JWT Bearer token required)
```
POST /api/auth/login
GET  /api/auth/me

GET  /api/stats/dashboard

GET    /api/leads?page=1&status=new
PUT    /api/leads/:id
DELETE /api/leads/:id
GET    /api/leads/export          ← CSV download

GET    /api/projects/all
POST   /api/projects              ← multipart/form-data
PUT    /api/projects/:id
DELETE /api/projects/:id

GET    /api/certificates/all
POST   /api/certificates          ← multipart/form-data
PUT    /api/certificates/:id
DELETE /api/certificates/:id

GET    /api/reviews/all
POST   /api/reviews
PUT    /api/reviews/:id
DELETE /api/reviews/:id
POST   /api/reviews/refresh       ← re-fetch from Google

GET    /api/content
PUT    /api/content               ← bulk key/value update
```

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGO_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Secret key for JWT tokens |
| `PORT` | No | API port (default: 5000) |
| `CLIENT_URL` | No | Frontend URL for CORS |
| `ADMIN_EMAIL` | No | Seed admin email |
| `ADMIN_PASSWORD` | No | Seed admin password |
| `CLOUDINARY_CLOUD_NAME` | No | Cloudinary (optional — uses local storage if blank) |
| `CLOUDINARY_API_KEY` | No | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | No | Cloudinary API secret |
| `GOOGLE_PLACES_API_KEY` | No | For real Google reviews |
| `GOOGLE_PLACE_ID` | No | Your Google Business Place ID |

### Frontend (`frontend/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_WHATSAPP_NUMBER` | No | WhatsApp number with country code |

---

## ☁️ Optional Services

### Cloudinary (Recommended for Production)
1. Sign up at [cloudinary.com](https://cloudinary.com) (free tier available)
2. Copy Cloud Name, API Key, API Secret to `backend/.env`
3. Images will be auto-optimized and served via CDN

### Google Reviews
1. Enable **Places API** in [Google Cloud Console](https://console.cloud.google.com)
2. Create API key, find your Place ID at [developers.google.com/maps/documentation/places/web-service/place-id](https://developers.google.com/maps/documentation/places/web-service/place-id)
3. Add both to `backend/.env`
4. Click "Sync Google" in Admin → Reviews to fetch, or wait for auto-refresh (every 6 hrs)

---

## 🚀 Production Deployment

### Backend → Railway / Render
```bash
# Set all .env variables in dashboard
# Deploy via GitHub or CLI
railway up
```

### Frontend → Vercel
```bash
cd frontend
npm run build
vercel --prod
# Set VITE_WHATSAPP_NUMBER in Vercel dashboard
```

### MongoDB → Atlas
1. Create free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Get connection string → set as `MONGO_URI`

---

## 🎨 Customization

### Change Company Name
- Admin Panel → Content → edit all text fields
- `frontend/index.html` → update `<title>` and meta description

### Change Colors
Edit `frontend/tailwind.config.js` → update the `solar` color palette

### Update WhatsApp Number
Admin Panel → Content → Contact Details → WhatsApp Number

### Solar Calculator Rates
Edit `frontend/src/components/common/SavingsCalculator.jsx`:
```js
const UNIT_COST         = 8     // ₹/kWh — change to your state rate
const COST_PER_WATT     = 45    // ₹/watt installed
const GOVT_SUBSIDY_RATE = 0.30  // 30% residential subsidy
```

---

## ✅ Features

| Feature | Status |
|---------|--------|
| Responsive mobile-first UI | ✅ |
| Dark premium green theme | ✅ |
| Animated hero + stats | ✅ |
| Solar Savings Calculator | ✅ |
| Before/After image slider | ✅ |
| WhatsApp floating button | ✅ |
| Lead capture forms (all pages) | ✅ |
| Google Reviews + auto-cache | ✅ |
| Admin JWT login | ✅ |
| Admin dashboard + charts | ✅ |
| Manage projects (CRUD + images) | ✅ |
| Manage certificates (CRUD + images) | ✅ |
| Manage reviews (approve/feature/sync) | ✅ |
| Edit website content live | ✅ |
| Export leads as CSV | ✅ |
| Cloudinary image hosting | ✅ |
| Local image fallback | ✅ |
| Rate limiting + Helmet security | ✅ |
| SEO meta tags | ✅ |
| Pagination everywhere | ✅ |

---

## 🐛 Common Issues

**MongoDB connection error:**
```bash
# Start local MongoDB
mongod --dbpath /data/db
# Or use MongoDB Atlas → update MONGO_URI
```

**CORS error:**
- Ensure `CLIENT_URL` in `backend/.env` exactly matches your frontend URL

**Images not uploading:**
- Without Cloudinary: `backend/uploads/` must be writable
- With Cloudinary: verify all 3 Cloudinary env vars are set

**Admin login fails:**
```bash
npm run seed   # re-run seed to create admin user
```

---

Built with ❤️ for India's solar revolution. MIT License.
