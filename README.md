# Global Like Counter Challenge

A simple full-stack application featuring a "Like" counter that persists across users via a backend API.

## Project Structure
- **backend/**: Node.js/Express + TypeScript API.
- **frontend/**: React + Vite + TypeScript UI.

## Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [npm](https://www.npmjs.com/)

## Getting Started

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
The server will run at: `http://localhost:3001`

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The application will be accessible at: `http://localhost:5174`

## Features
- Global counter maintained in server-side memory.
- Real-time updates when the "Like" button is clicked.
- Loading and error state handling.
- Minimal and responsive UI.
