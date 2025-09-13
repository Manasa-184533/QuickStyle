# QuickStyle - 30-Minute Fashion Delivery 🚀

India's first **30-minute fashion delivery** service! Get your favorite clothes delivered faster than you can decide what to wear.

## 🏍️ Revolutionary Concept
- **30-minute delivery guarantee**
- **Hyperlocal inventory management**
- **AI-powered logistics**
- **Try & return policy**
- **Real-time order tracking**

## 🚀 Quick Start

### Prerequisites
- Node.js (v20 or higher)
- npm
- Supabase account

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Database Setup
1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Get your database connection string
3. Update `backend/.env` with your DATABASE_URL

### 3. Start Development Servers

#### Option 1: Automatic Startup (Windows)
**Double-click either:**
- `start-dev.bat` (for Command Prompt)
- `start-dev.ps1` (for PowerShell)

#### Option 2: Manual Startup

**Terminal 1 - Backend (API Server):**

*PowerShell:*
```powershell
cd backend
$env:PORT=3001; npm run dev
```

*Command Prompt:*
```cmd
cd backend
set PORT=3001 && npm run dev
```

*Bash/Git Bash:*
```bash
cd backend
PORT=3001 npm run dev
```

🚀 Backend runs on: **http://localhost:3001**

**Terminal 2 - Frontend (Next.js App):**
```bash
cd frontend
npm run dev
```
🌐 Frontend runs on: **http://localhost:3000**

## 🎯 Port Configuration

- **Frontend (Next.js)**: http://localhost:3000
- **Backend (API)**: http://localhost:3001
- **Database**: Supabase (cloud)

## 📡 API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `GET /api/products/best-selling` - Get best-selling products
- `POST /api/checkout` - Process order

## 🌍 Features

### ✅ Completed
- **30-minute delivery focused UI**
- **Location-based services**
- **Global location search**
- **Responsive design**
- **Product catalog**
- **Order management**
- **Supabase integration**

### 🚧 Coming Soon
- **Delivery radius checker**
- **Real-time inventory**
- **Live order tracking**
- **Delivery partner app**
- **Payment integration**
- **User authentication**

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** with TypeScript
- **Tailwind CSS** for styling
- **React Hooks** for state management

### Backend
- **Node.js** with Express.js
- **Prisma ORM** for database
- **Supabase** PostgreSQL database

### DevOps
- **Vercel** (frontend deployment)
- **Railway/Heroku** (backend deployment)

## 🎨 Design Philosophy

**Speed-First Design:**
- Orange/red color scheme (urgency)
- Lightning bolt icons
- 30-minute timer prominently displayed
- "Emergency fashion" messaging

## 📱 Mobile-First

Optimized for mobile users who need:
- Quick ordering
- Location-based inventory
- Real-time delivery tracking
- One-tap reordering

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy to Vercel
```

### Backend (Railway)
```bash
cd backend
# Deploy to Railway with DATABASE_URL env var
```

## 🤝 Contributing

This is a revolutionary concept in Indian e-commerce. We're building the "Zepto for Fashion"!

## 📄 License

MIT License

---

**Built with ❤️ for instant fashion gratification** 🛍️⚡
