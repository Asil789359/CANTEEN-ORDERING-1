from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import MenuItem
from routers.auth import get_current_user
from models import User

router = APIRouter()

@router.get("/")
def get_menu(db: Session = Depends(get_db)):
    items = db.query(MenuItem).filter(MenuItem.available == True).all()
    return [{"id": item.id, "name": item.name, "price": item.price, "available": item.available} for item in items]

@router.post("/seed")
def seed_menu(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role.value != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    
    menu_data = [
        {"name": "Juice", "price": 10.0},
        {"name": "Juice", "price": 15.0},
        {"name": "Juice", "price": 30.0},
        {"name": "Samosa", "price": 12.0},
        {"name": "Sundal", "price": 15.0},
        {"name": "Egg Puff", "price": 18.0},
        {"name": "Kalyana Puff", "price": 25.0},
        {"name": "Tea", "price": 12.0},
        {"name": "Coffee", "price": 15.0},
        {"name": "Cream Bun", "price": 15.0},
    ]
    
    for data in menu_data:
        item = MenuItem(name=data["name"], price=data["price"])
        db.add(item)
    db.commit()
    return {"message": "Menu seeded"}
