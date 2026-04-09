# Student Management System - Client

This is the high-fidelity client interface for the Student Management System REST API. 

## Requirements
- Node.js (v20+)
- The backend API must be running on `http://localhost:3000`

## How to Start the Client Application
1. In this `CLIENT` directory, first install dependencies (like http-server and testcafe):
   ```bash
   npm install
   ```
2. Start the local client server:
   ```bash
   npm start
   ```
3. Open your browser and navigate to `http://localhost:8080` to view the application in its premium glassmorphic UI.

## Testing
This project uses **TestCafe** for functional end-to-end testing of the UI.
1. Ensure the backend API is running in another terminal.
2. Ensure the client is currently running (`npm start`) so that it exposes port `8080`.
3. In a new terminal within this `CLIENT` folder, run:
   ```bash
   npm test
   ```
This will spawn an automated Chrome instance that navigates the UI and verifies DOM interactions (creating and searching for students).
