# 🍽️ What to Eat

A recipe finder app — input your available ingredients and get recipes where at least 70% of the ingredients match what you have.

## Tech Stack

- **Frontend**: Vue 3 + Vite + Vue Router + Pinia
- **Backend**: Node.js + Express + MongoDB
- **Recipe Data**: TheMealDB (free API)
- **Auth**: Google OAuth via Passport.js

## Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas URI)
- Google OAuth credentials ([create here](https://console.cloud.google.com/apis/credentials))

### Server
```bash
cd server
cp .env.example .env   # fill in your values
npm install
node index.js
```

### Client
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## Features

- 🥕 Input available ingredients
- 🔍 Find recipes with ≥70% ingredient match
- 📖 View full recipe (image, ingredients, steps)
- ⭐ Rate recipes (1-5 stars)
- ❤️ Favorite recipes
- 👤 Profile page with saved favorites
- 🔐 Google login
