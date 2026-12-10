# ShopSphere – Full-Stack MERN E-commerce Website

A full-stack shopping application built with MongoDB, Express, React and Node.js. Product photos are included locally in `client/public/images`, so the storefront does not depend on external image URLs.

## Main features
- Responsive shopping homepage with hero banner, categories and product cards
- Product search, category filters and sorting
- Product details page
- Register, login and JWT-based authentication
- Password hashing with bcrypt
- Shopping cart with quantity updates
- Checkout and order placement
- User order history
- Admin dashboard to add, edit and delete products
- MongoDB product, user and order models
- Seed script that adds demo products

## Requirements
- Node.js 18 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup
Open a terminal in the project root:

```bash
npm install
npm run install:all
```

Create `server/.env` by copying `server/.env.example`, then set your MongoDB URL and JWT secret.

Windows PowerShell:
```powershell
Copy-Item server/.env.example server/.env
```

Start MongoDB, then seed demo products:
```bash
npm run seed --prefix server
```

Run both apps:
```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend health check: http://localhost:5000/api/health

## First admin account
1. Register through the website.
2. In a terminal, open MongoDB Shell (`mongosh`) and run:
```javascript
use shopsphere
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```
3. Log out and log in again. The Admin link will appear.

## Deployment
For a public deployment, use MongoDB Atlas rather than a local database. Deploy the Express API and React frontend separately, set environment variables on the hosting provider, and set the frontend API base URL to the deployed backend URL. Never commit `.env`.

## Project structure
```text
ShopSphere-MERN/
├── client/                 # React + Vite frontend
│   ├── public/images/      # Included local product photos and hero banner
│   └── src/
├── server/                 # Express + MongoDB backend
│   └── src/
├── package.json
└── README.md
```
