# Job Portal Backend

Node.js/Express API for the Job Portal application. Serves job listings from a SQLite database.

## Setup

1. Install dependencies:
\\\ash
npm install
\\\

2. Start the server:
\\\ash
npm start
\\\

The server runs on port 5000.

## API Routes

### GET /jobs
Fetch all jobs from the database.

**Response:**
\\\json
[
  {
    "id": 1,
    "title": "Senior React Developer",
    "company": "Acme Corp",
    "url": "http://example.com/job/1",
    "description": "...",
    "location": "Remote",
    "job_type": "Full-time",
    "created_at": "2026-07-13T19:39:03.135Z"
  }
]
\\\

### GET /jobs/:id
Fetch a single job by ID.

**Response:**
\\\json
{
  "id": 1,
  "title": "Senior React Developer",
  "company": "Acme Corp",
  "url": "http://example.com/job/1",
  "description": "...",
  "location": "Remote",
  "job_type": "Full-time",
  "created_at": "2026-07-13T19:39:03.135Z"
}
\\\

### POST /jobs
Create a new job.

**Request body (required: title, company, url):**
\\\json
{
  "title": "Frontend Engineer",
  "company": "WebCorp",
  "url": "http://webcorp.com/jobs/frontend",
  "description": "Build responsive web interfaces",
  "location": "San Francisco",
  "job_type": "Full-time"
}
\\\

**Response:**
\\\json
{
  "id": 2,
  "title": "Frontend Engineer",
  "company": "WebCorp",
  "url": "http://webcorp.com/jobs/frontend",
  "description": "Build responsive web interfaces",
  "location": "San Francisco",
  "job_type": "Full-time",
  "created_at": "2026-07-13T19:40:09.787Z"
}
\\\

**Error response (400 - missing required fields):**
\\\json
{
  "error": "Missing required fields: title, company, url"
}
\\\

## Database

- **File:** \db/jobs.db\ (SQLite)
- **Schema:** \db/schema.sql\
- **Table:** \jobs\

The database is automatically initialized on server startup.

## Week 10 Implementation

- SQLite database for persistent job storage
- POST endpoint with validation for creating jobs
- GET endpoint querying live database (no hardcoded data)
- Error handling middleware for consistent error responses
- CORS enabled for frontend communication

## Frontend Integration

The React frontend (\job-portal-react\) fetches jobs from \http://localhost:5000/jobs\ instead of the public Remotive API.
