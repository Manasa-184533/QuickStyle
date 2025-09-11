# QuickStyle - 30 Minute Fashion Delivery

🚀 **India's fastest fashion delivery service** - Get your favorite fashion items delivered in just 30 minutes!

## ✨ Features

- ⚡ **30-minute delivery** - Lightning fast fashion delivery
- 📍 **Location-based service** - GPS and manual location search
- 🛍️ **Modern e-commerce design** - Professional shopping experience
- 🌍 **Global location search** - Powered by OpenStreetMap/Nominatim
- 📱 **Responsive design** - Works on all devices
- 🎨 **Beautiful UI** - Modern, clean interface

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hooks** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Prisma** - Database ORM
- **PostgreSQL** - Database (Supabase)

### Database
- **Supabase** - PostgreSQL database hosting
- **Prisma schema** - Database modeling

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd quickstyle
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**
   - Create `backend/.env` file
   - Add your Supabase database URL:
     ```
     DATABASE_URL="your-supabase-connection-string"
     ```

5. **Set up the database**
   ```bash
   cd backend
   npm run db:push
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   Server runs on `http://localhost:3000`

2. **Start the frontend server** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend runs on `http://localhost:3001` (or next available port)

## 📱 Features Overview

### 🏠 Homepage
- Hero section with 30-minute delivery promise
- Category browsing (Women's, Men's, Kids, Accessories)
- Featured products with discounts
- Professional e-commerce layout

### 📍 Location Services
- GPS-based location detection
- Manual location search with autocomplete
- Global location support via Nominatim API
- Location-based delivery estimates

### 🛍️ Shopping Experience
- Product catalog with pricing
- Shopping cart functionality
- Professional product cards
- Discount badges and ratings

## 🗄️ Database Schema

### Models
- **User** - Customer information
- **Category** - Product categories
- **Product** - Fashion items
- **Order** - Customer orders
- **OrderItem** - Individual order items
- **OrderStatus** - Order tracking

## 🎨 Design System

- **Primary Colors**: Indigo/Purple gradients
- **Accent Color**: Yellow for CTAs
- **Typography**: Modern, clean fonts
- **Layout**: Responsive grid system
- **Components**: Reusable UI components

## 📦 Project Structure

```
quickstyle/
├── frontend/                 # Next.js frontend
│   ├── src/
│   │   ├── app/             # App router pages
│   │   ├── components/      # React components
│   │   └── hooks/           # Custom hooks
│   ├── package.json
│   └── tailwind.config.js
├── backend/                 # Express.js backend
│   ├── prisma/             # Database schema
│   ├── server.js           # Main server file
│   └── package.json
├── .gitignore
└── README.md
```

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Deploy with default Next.js settings

### Backend (Railway/Heroku)
1. Set up environment variables
2. Deploy with Node.js buildpack

### Database (Supabase)
- Already hosted on Supabase
- Connection string in environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support, email support@quickstyle.com or create an issue in this repository.

---

**Made with ❤️ for fashion lovers who value speed and style!**
