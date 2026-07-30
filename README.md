# MemoryVerse AI — Intelligent Digital Identity System

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

An AI-powered digital identity platform that helps students organize, understand, and retrieve their academic and professional documents. Built with a modern UI inspired by Notion, ChatGPT, and Google Drive.

---

## Problem Statement

Students accumulate academic documents — certificates, resumes, project reports, internship letters — across multiple platforms and formats. These documents are often scattered, unorganized, and difficult to retrieve when needed (job applications, higher education, interviews).

**MemoryVerse AI** solves this by providing:
- A centralized digital identity
- AI-powered document categorization
- Intelligent search and retrieval
- Visual timeline of achievements
- Knowledge graph of skill relationships

---

## Solution

MemoryVerse AI transforms scattered documents into a structured, searchable, and intelligent digital identity:

| Feature | Description |
|---------|-------------|
| **Upload** | Drag-and-drop PDF, DOCX, images |
| **AI Categorization** | Auto-sorts into Certificates, Projects, Internships, etc. |
| **Dashboard** | Real-time overview of your digital identity |
| **Timeline** | Chronological visualization of your journey |
| **Smart Search** | Natural language search across all documents |
| **AI Assistant** | Chat interface for instant answers |
| **Knowledge Graph** | Visual map of skill-document relationships |
| **Profile** | Complete digital identity profile |

---

## Architecture

```
memoryverse-ai-26/
├── backend/
│   ├── config/             # Database configuration
│   ├── controllers/        # API business logic
│   ├── middleware/          # Multer file upload config
│   ├── models/             # Mongoose schemas
│   ├── routes/             # Express route definitions
│   ├── seed/               # Sample data generator
│   ├── uploads/            # Uploaded file storage
│   ├── .env                # Environment variables
│   ├── package.json
│   └── server.js           # Entry point
├── frontend/
│   ├── public/
│   └── src/
│       ├── api/            # Axios client
│       ├── components/     # Reusable UI components
│       │   ├── ui/         # Card, Button, Input
│       │   ├── layout/     # Navbar, Sidebar, Layout
│       │   ├── dashboard/  # DashboardCards
│       │   ├── timeline/   # TimelineCard
│       │   ├── upload/     # UploadCard
│       │   ├── search/     # SearchBar
│       │   ├── assistant/  # ChatWindow
│       │   └── graph/      # KnowledgeGraph
│       ├── context/        # AuthContext
│       ├── pages/          # 10 pages
│       ├── App.jsx         # Router config
│       ├── main.jsx        # Entry point
│       └── index.css       # Global styles
├── docs/
│   └── architecture.md     # Detailed architecture docs
├── .gitignore
├── LICENSE
└── README.md
```

---

## Features

### Pages (10)
| Page | Route | Description |
|------|-------|-------------|
| Landing | `/landing` | Marketing page with features and CTA |
| Login | `/login` | Guest mode or sign-in |
| Dashboard | `/dashboard` | Stats, category breakdown, recent uploads |
| Upload | `/upload` | Drag-and-drop file upload with AI categorization |
| Timeline | `/timeline` | Chronological academic journey |
| Knowledge Graph | `/knowledge-graph` | Interactive skill-document network |
| Smart Search | `/search` | Full-text search with quick filters |
| AI Assistant | `/assistant` | Chat interface for document queries |
| Profile | `/profile` | Personal info, skills, achievements |
| 404 | `*` | Catch-all not-found page |

### API Endpoints (9)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/dashboard` | Dashboard statistics |
| `GET` | `/api/documents` | List documents (filter by `category` or `type`) |
| `GET` | `/api/documents/:id` | Get document by ID |
| `POST` | `/api/upload` | Upload a file (multipart/form-data) |
| `GET` | `/api/timeline` | Timeline grouped by year |
| `GET` | `/api/profile` | User profile with metadata |
| `GET` | `/api/search?q=` | Search across all documents |
| `POST` | `/api/assistant` | AI assistant chat |
| `GET` | `/api/knowledge-graph` | Graph nodes and edges |

---

## Installation

### Prerequisites
- Node.js 18+ (20+ recommended)
- npm 9+
- MongoDB (optional — runs with in-memory fallback)

### Quick Start

```bash
# 1. Clone
git clone https://github.com/Kavibharathi1307/memoryverse-ai-26.git
cd memoryverse-ai-26

# 2. Backend
cd backend
npm install
cp .env.example .env   # Edit GEMINI_API_KEY if using Gemini
npm run dev             # Starts on http://localhost:5000

# 3. Frontend (new terminal)
cd frontend
npm install
npm run dev             # Starts on http://localhost:3000
```

Open `http://localhost:3000` and click **Guest Mode** to explore the app immediately with pre-loaded sample data.

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/memoryverse` |
| `GEMINI_API_KEY` | Gemini API key (optional) | — |
| `NODE_ENV` | Environment | `development` |

---

## Design

### Theme
- **Background**: Deep navy/black (`#0a0615`)
- **Accent**: Purple (`#8b5cf6`) to Blue (`#3b82f6`) gradient
- **Glassmorphism**: Backdrop blur with subtle borders
- **Animations**: Fade-in, slide-up, scale-in with staggered delays
- **Icons**: Lucide React icon library

### Responsiveness
- Mobile sidebar with hamburger toggle
- Fluid grid layouts (1-6 columns)
- Touch-friendly targets

---

## Tech Stack

**Frontend** | **Backend** | **Database** | **AI**
---|---|---|---
React 18 | Node.js | MongoDB | Gemini API (ready)
Vite | Express | In-memory fallback | Keyword categorization
Tailwind CSS 3 | Multer | Mongoose ODM | Embedding-ready
React Router v6 | CORS | — | —
Axios | dotenv | — | —
Lucide Icons | — | — | —

---

## Future Scope

- **Gemini API Integration**: Natural language document analysis, automatic summaries, content extraction
- **PDF Parsing**: Extract text and metadata from uploaded PDFs
- **Semantic Search**: Embedding-based retrieval for better search results
- **Multi-User**: Authentication system with JWT, user-specific data
- **OCR**: Handwritten document recognition
- **Export**: Generate professional portfolio PDF from your data
- **Sharing**: Share your digital identity with recruiters via a public link
- **Analytics**: Skill gap analysis, learning path recommendations

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

## Screenshots

| Page | Preview |
|------|---------|
| Landing | *Screenshot here* |
| Dashboard | *Screenshot here* |
| Upload | *Screenshot here* |
| Timeline | *Screenshot here* |
| Search | *Screenshot here* |
| Assistant | *Screenshot here* |
| Knowledge Graph | *Screenshot here* |
| Profile | *Screenshot here* |

---

<p align="center">Built with ❤️ for hackathons</p>
