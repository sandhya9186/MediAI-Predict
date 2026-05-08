# MediAI Predict

A full-stack AI-powered disease prediction application with real-time chat between doctors and patients.

## Features
- User authentication (login/register)
- Doctor and patient dashboards
- Real-time chat via Socket.IO
- Disease prediction models
- Prevention tips

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express + Socket.IO
- Database: MongoDB

## Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (local or cloud instance)

### Installation
1. Clone the repo: `git clone <your-repo-url>`
2. Install server dependencies: `cd server && npm install`
3. Install client dependencies: `cd ../client && npm install`
4. Set up environment: Copy `server/.env` and update values (MongoDB URI, JWT secret)
5. Start server: `cd server && npm run dev`
6. Start client: `cd ../client && npm run dev`
7. Open http://localhost:5173

## Usage
- Register as a doctor or patient
- Access dashboards and chat features

## License
[Add your license here]