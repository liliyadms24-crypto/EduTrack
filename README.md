# EduTrack — Smart Study Planner

EduTrack is a full-stack study planning platform for managing subjects,
tasks, exams, learning progress, deadlines, and personalized study schedules.

## Stack

- Frontend: HTML5, CSS3, JavaScript
- Backend: Python, FastAPI
- Database: PostgreSQL
- ORM: SQLAlchemy
- Authentication: JWT

## Project structure

```text
frontend/
  index.html
  css/styles.css
  js/app.js
  assets/
backend/
  app/
    main.py
    core/
    models/
    routes/
    schemas/
    services/
  requirements.txt
database/
docs/
tests/
```

## Run locally

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Open `http://127.0.0.1:8000/docs` for the API documentation.

## Run backend tests

```bash
cd backend
pip install -r requirements-test.txt
python -m pytest -q
```
