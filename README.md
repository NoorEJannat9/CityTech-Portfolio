# City Tech IT — Portfolio Website

A full-stack portfolio website for **City Tech IT** built with React (frontend), Node.js/Express (backend), and MongoDB (database).

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Local Setup](#local-setup)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [Admin Panel](#admin-panel)
- [API Reference](#api-reference)
- [Database](#database)
- [Deployment](#deployment)
- [Handover Checklist](#handover-checklist)
- [Troubleshooting](#troubleshooting)

---

## Project Overview

This is a portfolio website for City Tech IT that includes:

- **Public site** — Hero, Services, Projects, Team, Stats, Contact form
- **Portfolio page** — Filterable project gallery
- **Admin dashboard** — Manage projects, services, team members, view inquiries, update stats
- **REST API** — Full CRUD for all content, JWT-protected admin routes
- **Auto-seeded database** — Sample data loads automatically on first run

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, React Router v6, Axios  |
| Backend   | Node.js, Express 4                |
| Database  | MongoDB, Mongoose                 |
| Auth      | JWT (JSON Web Tokens)             |
| Styling   | Plain CSS with CSS variables      |
| Icons     | Lucide React                      |

---

## Project Structure

```
citytech-portfolio/
│
├── backend/
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   ├── Contact.js           # Contact form submissions
│   │   ├── Project.js           # Portfolio projects
│   │   ├── Service.js           # Services offered
│   │   ├── Stats.js             # Company statistics
│   │   └── TeamMember.js        # Team members
│   ├── routes/
│   │   ├── auth.js              # POST /api/auth/login
│   │   ├── contact.js           # Contact form CRUD
│   │   ├── projects.js          # Projects CRUD
│   │   ├── services.js          # Services CRUD
│   │   ├── stats.js             # Stats read/update
│   │   └── team.js              # Team CRUD
│   ├── .env.example             # ← Copy this to .env and fill in values
│   ├── package.json
│   └── server.js                # Entry point, DB connection, data seeding
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── Footer.js
│   │   ├── pages/
│   │   │   ├── Home.js          # Landing page (Hero, Services, Team, Contact)
│   │   │   ├── Portfolio.js     # Filterable project gallery
│   │   │   ├── AdminLogin.js    # Admin login page
│   │   │   └── AdminDashboard.js# Admin panel
│   │   ├── utils/
│   │   │   ├── api.js           # Axios instance (auto-attaches JWT)
│   │   │   └── AuthContext.js   # React auth context
│   │   ├── App.js               # Routes
│   │   ├── index.css            # Global styles & CSS variables
│   │   └── index.js
│   └── package.json
│
└── README.md
```

---

## Prerequisites

Install the following before starting:

### 1. Node.js (v18 or higher)
Download from [https://nodejs.org](https://nodejs.org) — choose the **LTS** version.

Verify installation:
```bash
node -v    # should print v18.x.x or higher
npm -v     # should print 9.x.x or higher
```

### 2. MongoDB Community Server
Download from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)

After installation, start the MongoDB service:

```bash
# Windows (run in Command Prompt as Administrator)
net start MongoDB

# macOS
brew services start mongodb-community

# Linux (Ubuntu/Debian)
sudo systemctl start mongod
```

Verify MongoDB is running:
```bash
mongosh
# You should see a MongoDB shell prompt. Type exit to quit.
```

### 3. Git (optional, for cloning)
Download from [https://git-scm.com](https://git-scm.com)

---

## Local Setup

### Step 1 — Get the project files

If receiving as a ZIP:
1. Unzip the file
2. Place the `citytech-portfolio` folder somewhere on your computer (e.g. `Desktop/citytech-portfolio`)

If cloning from Git:
```bash
git clone <repository-url>
cd citytech-portfolio
```

### Step 2 — Install backend dependencies

```bash
cd backend
npm install
```

### Step 3 — Create the backend `.env` file

```bash
# Inside the backend folder:
cp .env.example .env
```

Then open `.env` and fill in the values (see [Environment Variables](#environment-variables) below).

### Step 4 — Install frontend dependencies

Open a new terminal, then:
```bash
cd frontend
npm install
```

---

## Environment Variables

The backend requires a `.env` file inside the `backend/` folder.
Copy `.env.example` to `.env` and update the values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/citytech_portfolio
JWT_SECRET=replace_this_with_a_long_random_string
ADMIN_EMAIL=admin@citytechit.com
ADMIN_PASSWORD=Admin@123
NODE_ENV=development
```

| Variable         | Description                                              |
|------------------|----------------------------------------------------------|
| `PORT`           | Port the backend server runs on (default: 5000)         |
| `MONGODB_URI`    | MongoDB connection string                                |
| `JWT_SECRET`     | Secret key for signing JWT tokens — **change this!**    |
| `ADMIN_EMAIL`    | Admin login email                                        |
| `ADMIN_PASSWORD` | Admin login password — **change this before launch!**   |
| `NODE_ENV`       | `development` or `production`                           |

> ⚠️ **Never commit the `.env` file to Git.** It is already listed in `.gitignore`.

---

## Running the Project

You need **two terminals open at the same time.**

### Terminal 1 — Start the Backend

```bash
cd backend
npm run dev
```

Expected output:
```
✅ MongoDB Connected
🚀 Server running on http://localhost:5000
🌱 Projects seeded
🌱 Services seeded
🌱 Team seeded
🌱 Stats seeded
```

> The "seeded" messages only appear on the **first run**. After that, data is already in the database.

### Terminal 2 — Start the Frontend

```bash
cd frontend
npm start
```

The browser will open automatically at **http://localhost:3000**

---

## Admin Panel

| URL                              | Description          |
|----------------------------------|----------------------|
| `http://localhost:3000`          | Public website       |
| `http://localhost:3000/portfolio`| Portfolio page       |
| `http://localhost:3000/admin/login` | Admin login       |
| `http://localhost:3000/admin`    | Admin dashboard      |

**Default admin credentials** (set in `.env`):
- Email: `admin@citytechit.com`
- Password: `Admin@123`

> Change these credentials in the `.env` file before handing the site to the client.

From the admin dashboard you can:
- Add / edit / delete **projects**
- Add / edit / delete **services**
- Add / edit / delete **team members**
- View and manage **contact form submissions**
- Update **company statistics** (projects completed, clients, etc.)

---

## API Reference

Base URL: `http://localhost:5000/api`

### Authentication
| Method | Endpoint         | Access | Description        |
|--------|------------------|--------|--------------------|
| POST   | `/auth/login`    | Public | Get JWT token      |

**Login request body:**
```json
{ "email": "admin@citytechit.com", "password": "Admin@123" }
```

**Login response:**
```json
{ "token": "eyJhbGciOi...", "message": "Login successful" }
```

---

### Projects
| Method | Endpoint           | Access | Description             |
|--------|--------------------|--------|-------------------------|
| GET    | `/projects`        | Public | Get all projects        |
| GET    | `/projects?featured=true` | Public | Get featured only |
| GET    | `/projects?category=SEO` | Public | Filter by category |
| GET    | `/projects/:id`    | Public | Get single project      |
| POST   | `/projects`        | Admin  | Create project          |
| PUT    | `/projects/:id`    | Admin  | Update project          |
| DELETE | `/projects/:id`    | Admin  | Delete project          |

**Project categories:** `Web Development`, `UI/UX Design`, `Software Development`, `SEO`, `Digital Marketing`, `Other`

---

### Services
| Method | Endpoint          | Access | Description      |
|--------|-------------------|--------|------------------|
| GET    | `/services`       | Public | Get all services |
| POST   | `/services`       | Admin  | Create service   |
| PUT    | `/services/:id`   | Admin  | Update service   |
| DELETE | `/services/:id`   | Admin  | Delete service   |

---

### Team
| Method | Endpoint       | Access | Description         |
|--------|----------------|--------|---------------------|
| GET    | `/team`        | Public | Get all members     |
| POST   | `/team`        | Admin  | Add member          |
| PUT    | `/team/:id`    | Admin  | Update member       |
| DELETE | `/team/:id`    | Admin  | Remove member       |

---

### Contact
| Method | Endpoint           | Access | Description              |
|--------|--------------------|--------|--------------------------|
| POST   | `/contact`         | Public | Submit contact form      |
| GET    | `/contact`         | Admin  | View all submissions     |
| PATCH  | `/contact/:id/read`| Admin  | Mark message as read     |
| DELETE | `/contact/:id`     | Admin  | Delete message           |

---

### Stats
| Method | Endpoint   | Access | Description        |
|--------|------------|--------|--------------------|
| GET    | `/stats`   | Public | Get company stats  |
| PUT    | `/stats`   | Admin  | Update stats       |

> **Admin routes** require the `Authorization: Bearer <token>` header.

---

## Database

**Database name:** `citytech_portfolio`

**Collections:**

| Collection   | Description                        |
|--------------|------------------------------------|
| `projects`   | Portfolio projects                 |
| `services`   | Services offered                   |
| `teammembers`| Team member profiles               |
| `contacts`   | Contact form submissions           |
| `stats`      | Company statistics (single record) |

### Viewing the database

Install **MongoDB Compass** (free GUI) from [https://www.mongodb.com/products/compass](https://www.mongodb.com/products/compass)

Connect with: `mongodb://127.0.0.1:27017`

### Resetting the database (start fresh)

```bash
mongosh
use citytech_portfolio
db.dropDatabase()
exit
```

Then restart the backend — it will re-seed all sample data automatically.

---

## Deployment

### Option A — Deploy to a VPS (e.g. DigitalOcean, Contabo)

1. Install Node.js and MongoDB on the server
2. Upload project files via FTP or Git
3. Install dependencies: `npm install` in both `backend/` and `frontend/`
4. Build the frontend: `cd frontend && npm run build`
5. Serve the `frontend/build` folder as static files from Express (add to `server.js`):
```js
app.use(express.static(path.join(__dirname, '../frontend/build')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../frontend/build/index.html')));
```
6. Use **PM2** to keep the backend running:
```bash
npm install -g pm2
cd backend
pm2 start server.js --name citytech-api
pm2 save
```

### Option B — Deploy frontend to Vercel / Netlify

1. Push the `frontend/` folder to GitHub
2. Connect to Vercel or Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Set environment variable: `REACT_APP_API_URL=https://your-backend-url.com/api`

### Option C — Use MongoDB Atlas (cloud database)

1. Create a free account at [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a cluster and get the connection string
3. Replace `MONGODB_URI` in `.env` with the Atlas connection string:
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/citytech_portfolio
```

---

## Handover Checklist

Before handing this project to the client or another developer, confirm:

- [ ] `.env` file is created and all values are filled in
- [ ] Admin email and password have been changed from the defaults
- [ ] `JWT_SECRET` has been changed to a strong random string
- [ ] MongoDB is running and database is seeded (check by visiting the site)
- [ ] Both `npm install` commands have been run (backend and frontend)
- [ ] The site loads at `http://localhost:3000`
- [ ] Admin login works at `http://localhost:3000/admin/login`
- [ ] Contact form submissions are saved (test it)
- [ ] The client has been given the admin credentials separately and securely
- [ ] `.env` file is **not** included in the zip/repo handover
- [ ] This README is included in the handover package

---

## Troubleshooting

**"MongoDB Connection Error"**
→ MongoDB service is not running. Start it:
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community
```

**"Cannot find module" errors**
→ Dependencies not installed. Run:
```bash
cd backend && npm install
cd ../frontend && npm install
```

**Frontend shows blank page or "Network Error"**
→ Backend is not running. Make sure Terminal 1 (backend) is running before starting the frontend.

**Port already in use**
→ Something else is using port 5000 or 3000. Change `PORT=5001` in `.env` and update `"proxy"` in `frontend/package.json` to match.

**Admin login says "Invalid credentials"**
→ Double-check `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the `backend/.env` file. Restart the backend after changing `.env`.

**Changes to `.env` not taking effect**
→ Stop the backend (`Ctrl+C`) and restart it with `npm run dev`.

---

## Contact & Support

Built by: **[Your Name / Your Company]**
For issues related to this codebase, contact: **[your-email@example.com]**

Client: **City Tech IT**
Website: [https://www.citytechit.com](https://www.citytechit.com)
