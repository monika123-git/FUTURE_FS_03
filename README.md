# ☕ Brew n Bistro Café — Full Stack Web App

A production-ready café website for **Brew n Bistro**, Visakhapatnam, India.
Built with React + Vite, Tailwind CSS, Framer Motion, Node.js, Express, and MongoDB.

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
# Backend
cd backend
npm install
cp .env.example .env     # Edit with your MongoDB URI and JWT secret

# Frontend
cd ../frontend
npm install
```

### 2. Configure `.env` (backend)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/brew-n-bistro
JWT_SECRET=your_super_secret_key
ADMIN_EMAIL=admin@brewnbistro.com
ADMIN_PASSWORD=Admin@123
CLIENT_URL=http://localhost:5173
```

### 3. Seed Sample Data

```bash
cd backend
node config/seed.js
```

### 4. Run

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🌐 Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, featured menu, reviews, booking CTA |
| `/menu` | Full menu with category filters and search |
| `/booking` | Table reservation form |
| `/contact` | Contact form + Google Maps (Vizag) |
| `/admin/login` | Admin login (JWT) |
| `/admin` | Dashboard — manage menu, bookings, orders, reviews |

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | — | Admin login |
| GET | `/api/menu` | — | Get menu (filter: ?category=Coffee&featured=true&search=) |
| POST | `/api/menu` | ✅ | Add menu item |
| PUT | `/api/menu/:id` | ✅ | Update menu item |
| DELETE | `/api/menu/:id` | ✅ | Delete menu item |
| POST | `/api/bookings` | — | Create booking |
| GET | `/api/bookings` | ✅ | Get all bookings |
| PUT | `/api/bookings/:id/status` | ✅ | Update booking status |
| DELETE | `/api/bookings/:id` | ✅ | Delete booking |
| GET | `/api/reviews` | — | Get approved reviews |
| GET | `/api/reviews/all` | ✅ | Get all reviews |
| POST | `/api/reviews` | — | Submit a review |
| PUT | `/api/reviews/:id/approve` | ✅ | Approve review |
| DELETE | `/api/reviews/:id` | ✅ | Delete review |
| POST | `/api/contact` | — | Send contact message |
| GET | `/api/contact` | ✅ | Get all messages |
| POST | `/api/orders` | — | Place order |
| GET | `/api/orders` | ✅ | Get all orders |
| PUT | `/api/orders/:id/status` | ✅ | Update order status |

---

## 🎨 Design System

- **Colors:** Espresso black `#0f0700`, Coffee brown `#8B5E3C`, Cream `#F5E6CC`
- **Fonts:** Playfair Display (headings), Lato (body), Dancing Script (accents)
- **Animations:** Framer Motion — parallax hero, scroll reveals, page transitions

---

## 🚢 Deploy

### Frontend → Vercel
```bash
cd frontend && npm run build
# Deploy /dist to Vercel
```

Set env variable in Vercel: `VITE_API_URL=https://your-backend.render.com`

### Backend → Render
1. Connect GitHub repo
2. Set root dir to `backend/`
3. Build: `npm install`, Start: `npm start`
4. Add environment variables from `.env`

---

## 📁 Project Structure

```
brew-n-bistro/
├── backend/
│   ├── server.js
│   ├── .env.example
│   ├── models/
│   │   ├── Menu.js
│   │   ├── Booking.js
│   │   ├── Review.js
│   │   ├── Contact.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── menu.js
│   │   ├── bookings.js
│   │   ├── reviews.js
│   │   ├── contact.js
│   │   └── orders.js
│   ├── middleware/
│   │   └── auth.js
│   └── config/
│       └── seed.js
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── App.jsx
        ├── index.css
        ├── context/
        │   ├── CartContext.jsx
        │   └── AuthContext.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── CartDrawer.jsx
        │   ├── MenuCard.jsx
        │   └── StarRating.jsx
        └── pages/
            ├── HomePage.jsx
            ├── MenuPage.jsx
            ├── BookingPage.jsx
            ├── ContactPage.jsx
            ├── AdminLogin.jsx
            └── AdminDashboard.jsx
```
