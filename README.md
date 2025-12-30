# NexusRide - Sports Bike Dealer & Configurator

A premium, futuristic sports bike dealer website with an interactive configurator.

## Tech Stack

### Frontend

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion (animations)
- React Router
- Lucide Icons

### Backend

- Express.js
- MongoDB + Mongoose
- CORS enabled
- RESTful API

## Quick Start

### 1. Backend Setup

```bash
cd server
npm install
npm run seed    # Seed database with bikes
npm run dev     # Start server on port 5000
```

### 2. Frontend Setup

```bash
cd client
npm install
npm run dev     # Start dev server on port 5173
```

### 3. MongoDB

Make sure MongoDB is running locally, or update `server/.env` with your MongoDB Atlas connection string.

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # Global state (BikeContext)
│   │   ├── pages/         # Route pages
│   │   ├── services/      # API service layer
│   │   └── index.css      # Tailwind + custom styles
│   └── .env               # Frontend env vars
│
└── server/                # Express backend
    ├── config/            # DB connection
    ├── controllers/       # Route controllers
    ├── models/            # Mongoose schemas
    ├── routes/            # API routes
    ├── seed.js            # Database seeder
    └── .env               # Backend env vars
```

## Features

- 🏍️ **Dynamic Bike Catalog** - Fetches from MongoDB
- 🎨 **Interactive Configurator** - Customize colors & wheels
- 💾 **Order Management** - Submit orders to database
- 📱 **Fully Responsive** - Mobile-first design
- ✨ **Premium Animations** - Parallax, scroll reveals, glitch effects
- 🌐 **API Integration** - Complete REST API

## API Endpoints

- `GET /api/bikes` - Get all bikes
- `POST /api/orders` - Create order
- `POST /api/contact` - Submit contact form

## Environment Variables

### Frontend (`client/.env`)

```
VITE_API_URL=http://localhost:5000/api
```

### Backend (`server/.env`)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nexusride
NODE_ENV=development
```

## License

MIT
