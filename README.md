# GiftLink — Fullstack Capstone Project

A platform that connects people who want to give away pre-loved items with people who'd rather receive than buy new.

## Tech Stack
- **Frontend:** React, React Router, Bootstrap
- **Backend:** Node.js, Express, MongoDB
- **Auth:** JSON Web Tokens (JWT), bcrypt
- **Sentiment:** Node + `natural` NPM package
- **CI/CD:** GitHub Actions, Docker

## Folder Layout
```
fullstack-capstone-project/
├── giftlink-backend/       # Express API for gifts, search, auth
├── giftlink-frontend/      # React SPA
├── sentiment/              # Sentiment-analysis microservice
├── user-story.md
└── .github/workflows/ci-cd.yml
```

## Running locally
```
# 1. MongoDB
mongoimport --db giftdb --collection gifts --file giftlink-backend/data/gifts.json --jsonArray

# 2. Backend (port 3060)
cd giftlink-backend && npm install && npm start

# 3. Sentiment (port 3070)
cd sentiment && npm install && npm start

# 4. Frontend (port 3000)
cd giftlink-frontend && npm install && npm start
```
