# Architecture Overview

## Services

### Client
- React SPA built with Vite
- Uses React Router for navigation
- Uses Socket.IO client for status updates

### Server
- Express REST API
- MongoDB via Mongoose
- JWT-based authentication
- Multer for image upload
- Socket.IO for real-time issue status events

### ML Service
- Flask microservice
- Accepts issue metadata
- Returns severity/category suggestions

## Main Flow

1. User signs up or logs in.
2. User submits issue with text, image, and location.
3. Express stores the issue and optionally calls the ML service.
4. Admin updates the issue status.
5. Socket.IO broadcasts the status update to connected clients.
