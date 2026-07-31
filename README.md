# VisualDSA – Interactive DSA Visualizer

Production-ready MERN application for visualizing Data Structures and Algorithms.

**Phase 1** — Project foundation, authentication, dashboard, routing, reusable components, backend APIs, and database models.

> DSA visualizations and algorithm logic ship in Phase 2.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, React Router, Zustand, Axios, Framer Motion, React Hot Toast, React Flow |
| Backend | Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcrypt, dotenv, cors |
| Deploy | Vercel (frontend), Render (backend) |

## Project Structure

```
VisualDSA/
├── frontend/          # React + Vite SPA
│   └── src/
│       ├── components/   # UI, layout, auth, dashboard
│       ├── pages/        # Route pages
│       ├── layouts/      # Main, Dashboard, Auth layouts
│       ├── hooks/        # Custom hooks
│       ├── services/     # Axios API clients
│       ├── store/        # Zustand stores
│       ├── types/        # TypeScript types
│       ├── utils/        # Helpers & constants
│       ├── contexts/     # React contexts
│       └── assets/
└── backend/           # Express API
    └── src/
        ├── controllers/
        ├── routes/
        ├── models/
        ├── middleware/
        ├── config/
        └── utils/
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
npm run dev
```

API runs at `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```

App runs at `http://localhost:5173`

## Environment Variables

### Backend (`.env`)

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5000) |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret for signing JWTs |
| `JWT_EXPIRES_IN` | Token expiry (default: 7d) |
| `CLIENT_URL` | Frontend origin for CORS |
| `NODE_ENV` | `development` \| `production` |

### Frontend (`.env`)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base URL |

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/profile` | Yes | Get profile |
| PUT | `/api/auth/profile` | Yes | Update profile |
| POST | `/api/visualizations/save` | Yes | Save visualization |
| GET | `/api/visualizations` | Yes | List visualizations |
| DELETE | `/api/visualizations/:id` | Yes | Delete visualization |
| GET | `/api/health` | No | Health check |

## Pages

- Landing, Login, Register
- Dashboard, Algorithms, Saved Visualizations
- Profile, Settings
- Algorithm placeholders (Coming in Phase 2)
- 404

## Deployment

### Frontend → Vercel

1. Connect the `frontend` directory to Vercel
2. Set `VITE_API_URL` to your Render API URL
3. Deploy (`vercel.json` handles SPA rewrites)

### Backend → Render

1. Use `render.yaml` or create a Web Service pointing at `backend/`
2. Set env vars: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`
3. Build: `npm install && npm run build` · Start: `npm start`

## License

MIT
