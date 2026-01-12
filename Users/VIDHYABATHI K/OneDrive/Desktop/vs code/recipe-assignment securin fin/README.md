# Recipe Assignment — Securin (Full-stack)

**Status:** Draft 

**Author:** Vidhyabathi K

---

## Project overview 🔧

This repository contains a small full-stack project for a recipe explorer. It includes:

- A **FastAPI** backend (in `backend/`) that persists recipes to a MySQL database and exposes REST endpoints.
- A **React** frontend (in `frontend/`) that fetches data from the backend and displays it in a UI.

The project was created as an assignment and includes data import utilities and a sample recipes dataset (`US_recipes_null.json`).

---

## Table of contents 📚

1. Features
2. Tech stack
3. Prerequisites
4. Installation & setup
   - Backend
   - Frontend
5. Running the project
6. API overview
7. Loading sample data
8. Troubleshooting
9. Next steps / TODOs
10. Contributing & License

---

## Features ✅

- FastAPI backend with CORS configured for `http://localhost:3000`.
- SQLAlchemy models and a `load_data.py` utility to import JSON recipes into a MySQL database.
- React frontend that calls API endpoints through `src/api/recipes.js`.

---

## Tech stack 🧩

- Backend: Python, FastAPI, SQLAlchemy, PyMySQL
- Frontend: React (Create React App), Axios
- Database: MySQL (local)

---

## Prerequisites ⚙️

- Python 3.10+ (or compatible)
- Node.js + npm (Node 16+ recommended)
- MySQL server for the backend data store
- Git (optional)

---

## Installation & setup 🛠️

### Backend

1. Open a terminal and go to the backend directory:

```bash
cd backend
```

2. Create and activate a Python virtual environment (Windows example):

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1    # PowerShell
```

(Or on macOS / Linux: `python -m venv .venv && source .venv/bin/activate`)

3. Install Python dependencies:

```bash
pip install -r requirements.txt
```

4. Prepare MySQL:

- Make sure MySQL is running.
- Create the database used by the project (default name in `database.py`):

```sql
CREATE DATABASE recipes_db;
```

5. Configure DB credentials:

- Edit `backend/database.py` and set `DATABASE_URL` to match your environment, e.g.:

```py
DATABASE_URL = "mysql+pymysql://<user>:<password>@localhost/recipes_db"
```

6. Import seed data (creates tables and inserts data):

```bash
python load_data.py
```

7. Start the backend server (development):

```bash
uvicorn main:app --reload
```

The backend will be available at `http://127.0.0.1:8000`.

### Frontend

1. Open a new terminal and go to the frontend directory:

```bash
cd frontend
```

2. Install npm packages and start the dev server:

```bash
npm install
npm start
```

The React app runs on `http://localhost:3000` by default and expects the backend at `http://127.0.0.1:8000` (see `src/api/recipes.js`).

---

## API overview 📡

Current endpoints available in `backend/main.py`:

- GET `/` — root health/status JSON
- GET `/health` — simple health check
- GET `/api/test` — test API returning sample data

Note: The frontend's `src/api/recipes.js` expects endpoints such as:

- GET `/api/recipes` — fetch recipes with optional query params
- GET `/api/recipes/:id` — fetch a single recipe by id

If those recipe endpoints are not yet implemented on the backend, you can either:

- Implement the required endpoints (recommended), or
- Update `frontend/src/api/recipes.js` to match backend routes.

Example `curl` commands:

```bash
curl http://127.0.0.1:8000/
curl http://127.0.0.1:8000/health
curl http://127.0.0.1:8000/api/test
```

---

## Loading sample data 📥

The file `backend/US_recipes_null.json` contains the recipe dataset. Running `python load_data.py` will create the `recipes` table and insert items from the JSON file (the script handles NaN/null values).

---

## Troubleshooting ⚠️

- Database connection errors: verify MySQL is running and `DATABASE_URL` in `backend/database.py` is correct.
- `pymysql` import error: ensure `pip install -r requirements.txt` completed successfully.
- CORS issues: `backend/main.py` allows `http://localhost:3000`; update `allow_origins` if your front-end runs on a different origin.
- Missing recipe endpoints: If you open the frontend and see errors for `/api/recipes`, implement endpoints in the backend or change the front-end API base path.

---

## Next steps / TODOs 💡

- Implement full CRUD API for recipes (if not implemented yet).
- Add environment variable support (e.g., read `DATABASE_URL` from `.env`).
- Add tests (backend and frontend) and CI pipeline.
- Improve error handling and add pagination for `/api/recipes`.

---

## Contributing 🤝

- Fork the repo, create a feature branch, implement changes, and open a PR.
- Add a short description of what you changed and how to test it.

---

## License

MIT — feel free to change this to the project's intended license.

---

## Contact

If you want help adding endpoints or environment-variable configuration, open an issue or message the author (Vidhyabathi K).

---

**File locations referenced**: `backend/`, `frontend/`, `backend/load_data.py`, `backend/database.py`, `frontend/src/api/recipes.js`.

If you want, I can also:

- Add `.env` support to the backend and read `DATABASE_URL` from environment variables,
- Implement the `/api/recipes` endpoints to match the frontend, or
- Add a quick setup script to create the MySQL database automatically.

---

Happy to refine this README if you'd like more details (screenshots, ER diagram, API examples, etc.).
