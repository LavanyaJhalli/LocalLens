# Local Lens - Civic Issue Management System

Full-stack starter project for civic issue reporting and management.

## Stack

- React + Vite frontend
- Node.js + Express backend
- MongoDB database
- Python + Flask ML service

## Key Features

- User authentication with JWT
- Issue reporting with image upload, description, and geolocation
- Admin dashboard for issue management
- Real-time status tracking with Socket.IO

## Project Structure

```text
Local-Lens-Civic-Issue-Management-System/
├── client/
├── server/
├── ml-service/
├── docs/
└── README.md
```

## Run Order

1. Start MongoDB
2. Start the Flask service on port 5001
3. Start the Express API on port 5000
4. Start the React client on port 5173

## Setup Commands

### From the project root

```bash
npm run dev
```

This starts the React client from the root workspace.

### Client

```bash
cd client
npm install
npm run dev
```

### Server

```bash
cd server
npm install
npm run dev
```

### ML Service

```bash
cd ml-service
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

## Suggested Bootstrap Commands

```bash
npm create vite@latest client -- --template react
cd server
npm init -y
npm install express mongoose cors dotenv bcryptjs jsonwebtoken multer socket.io axios
npm install -D nodemon
cd ../ml-service
pip install flask flask-cors python-dotenv pillow
```

## Env Files

- `client/.env.example`
- `server/.env.example`
- `ml-service/.env.example`

Copy each to `.env` and adjust values before running.
