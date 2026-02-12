from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Order, OrderStatus, User
from routers.auth import get_current_user
from pydantic import BaseModel

router = APIRouter()

class StatusUpdate(BaseModel):
    order_id: str
    status: str

@router.get("/orders")
def get_all_orders(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role.value != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    orders = db.query(Order).all()
    return [{"id": o.id, "user_id": o.user_id, "status": o.status.value, "token_number": o.token_number, "total_amount": o.total_amount} for o in orders]

@router.patch("/order-status")
def update_order_status(update: StatusUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role.value != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    order = db.query(Order).filter(Order.id == update.order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    order.status = OrderStatus(update.status)
    db.commit()
    return {"message": "Status updated"}

@router.get("/analytics")
def get_analytics(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role.value != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    # Simple analytics
    total_orders = db.query(Order).count()
    total_revenue = db.query(Order).with_entities(db.func.sum(Order.total_amount)).scalar() or 0
    return {"total_orders": total_orders, "total_revenue": total_revenue}
