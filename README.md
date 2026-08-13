# Open Source Practice

A beginner-friendly full-stack project for practicing open-source development.

## Features

- Create, view, update, and delete notes
- React frontend with Vite
- Node.js + Express REST API
- In-memory data storage for simple setup
- Responsive UI
- Basic API error handling

## Tech Stack

- React
- Vite
- Node.js
- Express
- JavaScript

## Project Structure

```text
open-source-practice/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── data.js
│   │   └── index.js
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Run Locally

### Backend

```bash
cd server
npm install
npm run dev
```

The API runs on `http://localhost:5000`.

### Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs on the Vite development URL shown in the terminal.

## API

- `GET /api/notes`
- `POST /api/notes`
- `PUT /api/notes/:id`
- `DELETE /api/notes/:id`
- `GET /api/health`

## Purpose

This project is intended for learning and practicing Git, GitHub, React, Node.js, Express, REST APIs, debugging, testing, documentation, and open-source contribution workflows.
