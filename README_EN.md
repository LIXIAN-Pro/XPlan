<p align="center">
  <img src="xplan/public/favicon.png" width="80" alt="XPlan Logo" />
</p>

<h1 align="center">XPlan</h1>
<p align="center">The Thinking Fitness Companion</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express" alt="Express" />
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql" alt="MySQL" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License" />
</p>

> **中文文档**：[README.md](./README.md)

---

## Overview

XPlan is a mobile-first fitness training management application. It goes beyond simple workout logging — it **generates daily training plans based on your exercise library**, tracks progress, and calculates nutrition plans, covering the entire workflow from "what should I train today?" to "what should I eat?"

**Core philosophy**: Complete training management with the simplest possible interactions.

### Features

| Feature | Description |
|---|---|
| 🏋️ **Training Plan** | Select muscle groups, auto-match exercises. Recognizes 3-day/5-day split routines |
| ✅ **Workout Check-in** | Adjustable sets, rest countdown timer, cardio stopwatch, exercise checklist. Auto-resumes if interrupted |
| 📊 **Progress Tracking** | Calendar heatmap, training history, CSV export, workout streak tracking |
| 🏆 **Personal Records** | Bench press / squat / deadlift / pull-up PR tracker + custom records + bodyweight ratio |
| 🥗 **Diet Calculator** | BMI + Mifflin-St Jeor equation. 4 plans: muscle gain, fat loss, weight loss, maintenance |
| 🎨 **6 Color Themes** | Hermes / Charcoal / Bottega / Cartier / Tiffany / LV |
| 🌐 **i18n** | 中文 / English / 日本語 / 한국어 |
| 🔐 **Account System** | Phone number registration, JWT authentication, cloud data sync |

---

## Architecture

```
┌─────────────────────────────────┐
│         Browser                 │
│   React 19 + TypeScript + Vite  │
│   localStorage (offline-first)  │
└──────────────┬──────────────────┘
               │ HTTP
               ▼
┌─────────────────────────────────┐
│         Nginx (Reverse Proxy)   │
│   /xplan     → Static files     │
│   /xplan-api → Express :3001    │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────┐
│      Express 5 API Server       │
│   JWT Auth · RESTful Endpoints  │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────┐
│         MySQL 8 Database        │
│   users · user_config           │
│   training_records              │
└─────────────────────────────────┘
```

### Frontend

- **React 19** + **TypeScript** — type-safe component architecture
- **Vite 8** — lightning-fast HMR, production bundle < 350KB (gzip)
- **React Router v7** — HashRouter for client-side routing
- **CSS Modules** — zero runtime overhead, scoped styles
- **Inline SVG** — all icons hand-drawn, zero third-party UI dependencies
- **localStorage offline-first** — fully functional without network, auto-syncs when back online

### Backend

- **Express 5** + **TypeScript** — lightweight API server
- **JWT** — 30-day expiry, stateless authentication
- **mysql2** — raw SQL with connection pooling
- **Full-sync strategy** — pull all data on login, push all data on save

### Data Sync Flow

```
Register → MySQL insert → Return JWT
Login → MySQL verify → Return JWT + full data → localStorage
During use → Write localStorage (instant) → Background push to MySQL
Cross-device → Login pulls latest → Overwrites local
```

---

## Quick Start

### Prerequisites

- Node.js ≥ 18
- MySQL ≥ 8.0
- npm ≥ 9

### Local Development

```bash
# 1. Clone
git clone https://github.com/<your-username>/XPlan_System.git
cd XPlan_System

# 2. Frontend
cd xplan
npm install
npm run dev        # http://localhost:5173

# 3. Backend (new terminal)
cd server
npm install
# Edit .env with your database password
npm run dev        # http://localhost:3001

# 4. Initialize database
mysql -u root -p xplan < server/init.sql
```

### Production Deployment

```bash
# Build frontend
cd xplan && npm run build    # Outputs to dist/

# Build backend
cd server && npm run build   # Outputs to dist/

# Nginx config: see nginx.conf
# Process manager:
pm2 start server/dist/index.js --name xplan-server
```

---

## Project Structure

```
XPlan_System/
├── xplan/                      # Frontend
│   ├── src/
│   │   ├── pages/              # 11 page components
│   │   │   ├── LoginPage/      # Auth
│   │   │   ├── HomePage/       # Home & guides
│   │   │   ├── TodayPage/      # Today's workout setup
│   │   │   ├── PlanPage/       # Workout check-in
│   │   │   ├── CardioTimerPage/# Cardio timer
│   │   │   ├── ExercisesPage/  # Exercise library
│   │   │   ├── DietPage/       # Diet calculator
│   │   │   ├── ProgressPage/   # Progress tracking
│   │   │   ├── RecordsPage/    # Personal records
│   │   │   ├── SettingsPage/   # Settings
│   │   │   └── MePage/         # Profile
│   │   ├── components/         # Shared components
│   │   │   ├── Layout/         # Page shell
│   │   │   ├── BottomBar/      # Tab navigation
│   │   │   ├── Calendar/       # Month calendar
│   │   │   └── CountdownTimer/ # Rest timer
│   │   ├── services/           # API client layer
│   │   ├── context/            # Theme + Language
│   │   ├── utils/              # Utilities
│   │   ├── i18n/               # 4-language translations
│   │   ├── data/               # Exercise & cardio data
│   │   └── types/              # TypeScript types
│   └── vite.config.ts
│
├── server/                     # Backend
│   ├── src/
│   │   ├── index.ts            # Express entry point
│   │   ├── db.ts               # MySQL connection pool
│   │   ├── types.ts            # Shared type definitions
│   │   ├── middleware/auth.ts   # JWT middleware
│   │   └── routes/
│   │       ├── auth.ts         # Register / Login
│   │       └── data.ts         # Data sync
│   ├── init.sql                # Database schema
│   └── .env.example
│
├── nginx.conf                  # Nginx config template
├── README.md                   # 中文文档
└── README_EN.md                # English docs
```

---

## API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/xplan-api/auth/register` | No | Register with phone & password |
| POST | `/xplan-api/auth/login` | No | Login, returns JWT |
| GET | `/xplan-api/data/sync` | JWT | Pull all user data |
| POST | `/xplan-api/data/sync` | JWT | Push all user data |
| GET | `/xplan-api/data/records` | JWT | Get training records |
| GET | `/xplan-api/health` | No | Health check |

---

## Design Principles

- Mobile-first, max-width 430px centered
- Pure black background `#000000` with 6 accent color themes
- No `:hover` pseudo-classes, no gradients, no emoji
- All icons are hand-crafted inline SVGs with stroke rendering
- Zero third-party UI component libraries (no Ant Design, MUI, etc.)
- Modal animations use 0.3s cubic-bezier spring curves

---

## Browser Support

iOS Safari 15+ · Android Chrome 90+ · Latest Chrome / Firefox / Safari

---

## License

MIT License

---

<p align="center">
  <sub>Made with ❤️ by XPlan Dev</sub>
</p>
