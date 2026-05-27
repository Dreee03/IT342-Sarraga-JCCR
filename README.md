# IT342-Sarraga-JCCR

## Project Overview

JCCR is a car rental marketplace with a backend, web frontend, and mobile workspace. The repository is organized so the backend, web app, and mobile app live at the same top level.

## Repository Layout

- [backend/](backend) - Spring Boot backend
- [frontend/](frontend) - Web frontend
- [mobile/](mobile) - Mobile workspace

## Vertical Slice Structure

The project is organized by feature/module rather than technical layer.

### Backend slices
- `backend/src/main/java/edu/cit/sarraga/jccr/auth` - authentication feature
- `backend/src/main/java/edu/cit/sarraga/jccr/rental` - rental marketplace feature

### Web slices
- `frontend/web/src/features/auth` - login and registration flow
- `frontend/web/src/features/rental` - car listing, booking, and map view

## Phase 1 and Phase 2

### Phase 1
- Authentication flow
- Register and login screens
- Role support for Car Owner and Renter

### Phase 2
- Car marketplace and booking flow
- Auto-calculated booking totals in PHP
- Map view for destinations and tourist spots
- Owner and renter role-based restrictions

## How to Run

### Backend
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

### Web Frontend
```powershell
cd frontend\web
npm install
npm start
```

The backend reads Supabase settings from the repo root [.env](.env). The web app runs on port 3001 and proxies API calls to the backend on port 8080.

### Web Tests
```powershell
cd frontend\web
npm test -- --watchAll=false
```

### Backend Tests
```powershell
cd backend
.\mvnw.cmd test
```

## Notes

- The backend is now stored in the top-level [backend/](backend) folder.
- The web app is in [frontend/web](frontend/web).
- The mobile workspace exists at [mobile/](mobile), but the source tree was not available in this environment for full refactor validation.