from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

from database import SessionLocal
from models import Recipe

app = FastAPI(
    title="Securin Assignment Backend",
    description="FastAPI backend with MySQL integration",
    version="1.0.0"
)

# -----------------------------
# CORS Configuration (React)
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Root Endpoint
# -----------------------------
@app.get("/", tags=["Health Check"])
def root():
    return JSONResponse(
        content={
            "status": "success",
            "message": "FastAPI backend is running successfully 🚀"
        }
    )

# -----------------------------
# Health Check Endpoint
# -----------------------------
@app.get("/health", tags=["Health Check"])
def health_check():
    return {"status": "OK"}

# -----------------------------
# Get All Recipes (USED BY FRONTEND)
# -----------------------------
@app.get("/api/recipes", tags=["Recipes"])
def get_recipes():
    db: Session = SessionLocal()
    recipes = db.query(Recipe).all()
    db.close()
    return recipes

# -----------------------------
# Get Recipe By ID
# -----------------------------
@app.get("/api/recipes/{recipe_id}", tags=["Recipes"])
def get_recipe_by_id(recipe_id: int):
    db: Session = SessionLocal()
    recipe = db.query(Recipe).filter(Recipe.id == recipe_id).first()
    db.close()
    return recipe

# -----------------------------
# Test Endpoint
# -----------------------------
@app.get("/api/test", tags=["Test"])
def test_api():
    return {
        "message": "API is working",
        "data": [1, 2, 3]
    }
