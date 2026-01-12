import json
import math
from database import engine, SessionLocal
from models import Recipe, Base

Base.metadata.create_all(bind=engine)
db = SessionLocal()

def clean(value):
    if value is None:
        return None
    if isinstance(value, float) and math.isnan(value):
        return None
    return value

with open("US_recipes_null.json", encoding="utf-8") as f:
    data = json.load(f)

for _, item in data.items():
    recipe = Recipe(
        cuisine=item.get("cuisine"),
        title=item.get("title"),
        rating=clean(item.get("rating")),
        prep_time=clean(item.get("prep_time")),
        cook_time=clean(item.get("cook_time")),
        total_time=clean(item.get("total_time")),
        description=item.get("description"),
        nutrients=item.get("nutrients"),
        serves=item.get("serves")
    )
    db.add(recipe)

db.commit()
db.close()

print("✅ Data inserted successfully")
