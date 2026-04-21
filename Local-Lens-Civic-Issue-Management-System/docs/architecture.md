# Architecture Overview

## Main Modules

### Frontend
- Authentication pages
- Citizen reporting form
- Citizen dashboard
- Admin dashboard
- Socket listener for live updates

### Backend
- Auth routes and JWT middleware
- Issue CRUD and status update APIs
- File upload handling
- MongoDB models
- Socket.IO broadcast layer

### ML Service
- Flask endpoint for issue analysis
- Starter keyword-based classification
- Ready extension point for image analysis models

## Request Flow

1. A citizen logs in or registers.
2. The citizen submits an issue with metadata and optional image.
3. The backend stores the issue in MongoDB.
4. The backend calls the ML service for a first-pass category and severity.
5. An admin updates issue status.
6. The backend broadcasts the change in real time to connected clients.

