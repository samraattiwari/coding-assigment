# Fullstack Landing + Admin (Placement Task)

This repository is a full-stack assignment: a landing page and admin panel to manage projects, clients, contact entries, and newsletter subscribers.

## Tech stack
- Frontend: React (Vite), axios
- Backend: Node.js, Express, MongoDB (Mongoose)
- File upload: multer + sharp (server-side cropping)

## Run locally
1. Start MongoDB or create an Atlas cluster and set MONGODB_URI.
2. Backend:
   - cd backend
   - cp .env.example .env and update MONGODB_URI
   - npm install
   - npm run dev
3. Frontend:
   - cd frontend
   - cp .env.example .env
   - npm install
   - npm run dev
4. Open the frontend URL printed by Vite (default http://localhost:5173).

## Notes
- Do not commit .env or sensitive data.
- Uploaded images are stored in backend/uploads (for production use Cloudinary/S3).
