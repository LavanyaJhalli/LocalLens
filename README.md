# Local Lens - Civic Issue Management System

Local Lens is a full-stack civic issue management starter project built with:

- Frontend: React + Vite
- Backend: Node.js + Express + MongoDB + Socket.IO
- ML service: Python + Flask

It includes starter flows for:

- User authentication
- Issue reporting with image, description, and location
- Admin dashboard
- Real-time status tracking

## Folder Structure

```text
Local-Lens-Civic-Issue-Management-System/
├── client/
├── server/
├── ml-service/
├── docs/
└── README.md
```

## Setup Commands

### Frontend

```bash
cd client
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
npm run dev
```

### ML service

```bash
cd ml-service
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

### MongoDB

Use a local MongoDB instance or MongoDB Atlas, then place the connection string in `server/.env`.

## Suggested Installation Commands

```bash
npm create vite@latest client -- --template react
cd server
npm init -y
npm install express mongoose cors dotenv bcryptjs jsonwebtoken multer socket.io axios
npm install -D nodemon
cd ../ml-service
pip install flask flask-cors python-dotenv pillow
```

## Environment Files

- `server/.env.example`
- `client/.env.example`
- `ml-service/.env.example`

Copy each example file to `.env` before running.

## Core Architecture

- `client` handles UI, auth state, issue submission, dashboards, and socket listeners.
- `server` exposes REST APIs, stores users/issues in MongoDB, and emits real-time status updates.
- `ml-service` accepts issue metadata and returns a lightweight issue assessment payload.

## Next Recommended Steps

1. Add cloud image storage such as Cloudinary or S3.
2. Replace the Flask heuristic with an actual computer vision model.
3. Add role-based permissions and audit logs.
4. Add tests for auth, issue workflows, and socket events.

