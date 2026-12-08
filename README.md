
# MediSlot - Clinic Appointment Booking System

## Project Overview
MediSlot is a clinic appointment booking system built using React, Node.js, Express.js and MongoDB.

## Technologies Used
- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- NodeCache
- EventEmitter

## Backend Setup
1. Open the backend folder.
2. Run `npm install`.
3. Create a `.env` file using `.env.example`.
4. Start MongoDB.
5. Run `node seed.js` to add doctors.
6. Run `npm start`.

Backend runs on http://localhost:5000.

## Frontend Setup
1. Open the frontend folder.
2. Run `npm install`.
3. Run `npm run dev`.

Frontend runs on http://localhost:5173.

## API Features
- Patient registration and login
- JWT authentication
- View available doctors
- Book appointments
- View and cancel appointments
- Doctor appointment status updates
- Appointment validation and conflict handling

## Task 5: Performance and Events

### Caching
NodeCache stores doctor data for 60 seconds.
- MISS: Data is fetched from MongoDB and cached.
- HIT: Cached data is returned.
- Doctor updates invalidate the cache.
- Response header: X-Cache.

### Event-Driven Notifications
EventEmitter triggers an appointment booking event.
A separate listener simulates an SMS reminder after 2 seconds.
The API response does not wait for the reminder.

### Scaling Analysis
For multiple backend instances, an in-memory cache is not shared.
A distributed cache such as Redis can be used.
A shared message queue can handle notification events.
Database-level atomic slot protection is needed to avoid duplicate bookings.
JWT allows stateless authentication across instances.

## Richardson Maturity Model
The API follows Level 2 because it uses HTTP resources, HTTP methods and status codes.

## Conclusion
MediSlot provides a complete appointment booking workflow with authentication, database integration, caching and event-driven notifications.
