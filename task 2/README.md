# Library RESTful API

Simple REST API for managing books in a library.

## Tech Stack
Node.js
Express.js
MongoDB
Mongoose

## Project Structure

library-api/
│
├── server.js
├── package.json
├── .env
├── routes/
│   └── books.js
├── models/
│   └── Book.js
└── README.md

## Installation

npm install

## Run Server

node server.js

Server URL:
http://localhost:3000

## API Endpoints

GET /api/books
GET /api/books/:id
POST /api/books
PUT /api/books/:id
DELETE /api/books/:id

Example Body:

{
"title":"Atomic Habits",
"author":"James Clear",
"year":2018
}