# React + TanStack Query (Events App)

A full-stack demo project that showcases how to build an application with **React Router** on the frontend and **TanStack Query (React Query)** for data fetching, caching, and mutations, backed by a minimal **Express** REST API.

## Features

### Frontend
- Events list page (`/events`)
- Event details page (`/events/:id`)
- Create new event (`/events/new`)
- Edit event (`/events/:id/edit`)
- Client-side routing with **react-router-dom**
- Server state management with **@tanstack/react-query**
    - Query caching
    - Background refetching (depending on query configuration)
    - Mutations for creating/updating/deleting events

### Backend (REST API)
- Express server with JSON-body parsing
- Basic CRUD for events stored in JSON files
- CORS enabled for local development
- Endpoints:
    - `GET /events` (supports `?search=` and `?max=` query params)
    - `GET /events/:id`
    - `POST /events`
    - `PUT /events/:id`
    - `DELETE /events/:id`
    - `GET /events/images`

## Tech Stack

### Frontend
- **React** (React 19)
- **Vite**
- **@tanstack/react-query** (TanStack Query v5)
- **react-router-dom**
- **ESLint** (React / Hooks / React Refresh plugins)

### Backend
- **Node.js**
- **Express**


## Getting Started

### 1) Backend install

```bash
npm install
npm start

```
### 2) Frontend install

```bash
npm install
npm install @tanstack/react-query
npm run dev
```
