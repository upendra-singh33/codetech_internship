
# Real-Time Collaborative Editor

This project is a simple collaborative coding or note‑taking tool similar to Google Docs.  
It allows multiple users to edit the same document in real time using WebSockets.

---

# Technologies Used

Frontend
- HTML
- JavaScript

Backend
- Node.js
- WebSocket (ws library)
- Express

---

# How The Project Works

1. The Node.js server runs an HTTP server with Express.
2. A WebSocket server is attached to the HTTP server.
3. When a user opens the webpage, a WebSocket connection is created.
4. When a user types in the editor:
   - The text is sent to the server via WebSocket.
5. The server:
   - Updates the shared document.
   - Broadcasts the updated content to all connected users.
6. All users receive the update instantly and their editor refreshes.

This enables real‑time collaboration.

---

# Project Structure

collab-editor/
│
├── server.js
├── package.json
├── README.md
│
└── public/
    ├── index.html
    └── script.js

---

# Installation

Step 1: Install Node.js

Download from:
https://nodejs.org

Step 2: Install dependencies

Open terminal in project folder and run:

npm install

Step 3: Start server

npm start

Server will run on:

http://localhost:3000

---

# How To Test Collaboration

1. Start the server
2. Open http://localhost:3000 in multiple browser tabs
3. Type in one tab
4. The text will appear in all other tabs instantly

---

# Possible Improvements

- Add user cursors
- Add document saving with MongoDB
- Add authentication
- Use Operational Transform or CRDT for better conflict handling
- Add syntax highlighting for coding

---

# Author

Collaborative WebSocket Demo Project
