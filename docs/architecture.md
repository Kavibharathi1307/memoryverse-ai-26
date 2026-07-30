# Architecture Overview

## System Architecture

MemoryVerse AI follows a modern client-server architecture:

```
┌─────────────────────┐     ┌──────────────────────┐
│    Frontend (React)  │────▶│   Backend (Express)   │
│    Port 3000         │     │   Port 5000           │
│    Vite Dev Server   │     │   REST API            │
└─────────────────────┘     └───────┬──────────────┘
                                    │
                          ┌─────────▼──────────┐
                          │   Data Layer        │
                          │                     │
                          │  ┌───────────────┐  │
                          │  │   MongoDB      │  │
                          │  │  (optional)    │  │
                          │  └───────────────┘  │
                          │                     │
                          │  ┌───────────────┐  │
                          │  │  In-Memory     │  │
                          │  │  Fallback      │  │
                          │  └───────────────┘  │
                          └─────────────────────┘
```

## Data Flow

1. User interacts with the React frontend
2. Frontend sends HTTP requests to Express backend via Axios
3. Backend processes requests through controllers
4. Controllers read/write data (MongoDB or in-memory fallback)
5. File uploads are handled by Multer and stored in `uploads/` directory

## Frontend Architecture

### Component Tree

```
App
├── Landing (public)
├── Login (public)
├── Layout (protected)
│   ├── Navbar
│   ├── Sidebar
│   └── <Outlet>
│       ├── Dashboard
│       │   └── DashboardCards
│       ├── Upload
│       │   └── UploadCard
│       ├── Timeline
│       │   └── TimelineCard
│       ├── Search
│       │   └── SearchBar
│       ├── Assistant
│       │   └── ChatWindow
│       ├── KnowledgeGraph
│       │   └── KnowledgeGraph
│       └── Profile
└── NotFound
```

### State Management

- **AuthContext**: React Context for authentication state (persisted to localStorage)
- **Component-local state**: All data-fetching state is managed locally with `useState`/`useEffect`

## Backend Architecture

### API Layer

```
Express App
├── Middleware (CORS, JSON parsing, error handler)
├── Routes (/api/*)
│   ├── GET    /dashboard        → Dashboard stats
│   ├── GET    /documents        → List documents (with filters)
│   ├── GET    /documents/:id    → Single document
│   ├── POST   /upload           → Upload file + auto-categorize
│   ├── GET    /timeline         → Chronological events
│   ├── GET    /profile          → User profile
│   ├── GET    /search?q=        → Full-text search
│   ├── POST   /assistant        → AI assistant response
│   └── GET    /knowledge-graph  → Graph nodes & edges
└── Static: /uploads/*
```

### Data Layer

The backend supports two modes:

1. **MongoDB mode**: When MongoDB is available, data persists across restarts
2. **In-memory fallback**: When MongoDB is unavailable, data is stored in memory (seeded on startup)

## AI Architecture (Gemini-Ready)

The project includes stub implementations for:

- **Keyword-based categorization** → Ready for Gemini API integration
- **AI Assistant responses** → Ready for Gemini natural language understanding
- **Semantic search** → Ready for embedding-based retrieval

To integrate Gemini API:

1. Set `GEMINI_API_KEY` in `backend/.env`
2. Create a Gemini service in `backend/services/gemini.js`
3. Replace keyword logic in `documentController.js` with Gemini calls

## Design System

- **Theme**: Dark (background: `#0a0615`)
- **Accents**: Purple (`#8b5cf6`) + Blue (`#3b82f6`)
- **Components**: Glassmorphism cards with backdrop blur
- **Animations**: Fade-in, slide-up, scale-in with staggered delays
- **Typography**: Inter (body), JetBrains Mono (code)
