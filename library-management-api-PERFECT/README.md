# Library Management REST API

## Setup
npm install
npx prisma migrate dev
npm run dev

## Features
✔ Full CRUD for books & members  
✔ Borrow / return lifecycle  
✔ 14-day loan rule  
✔ Fine calculation ($0.50/day)  
✔ Auto member suspension  
✔ State machine enforcement  

## Core Endpoints
POST /books  
GET /books  
GET /books/available  
POST /members  
GET /members/:id/borrowed  
POST /transactions/borrow  
POST /transactions/:id/return  
GET /transactions/overdue  
POST /fines/:id/pay