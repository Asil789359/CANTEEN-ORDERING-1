from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Order, OrderItem, MenuItem, OrderStatus, User
from routers.auth import get_current_user
from pydantic import BaseModel
from typing import List
import uuid
import razorpay

router = APIRouter()

RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID", "your-key-id")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "your-key-secret")
client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))

class CartItem(BaseModel):
    menu_item_id: str
    quantity: int

class CartRequest(BaseModel):
    items: List[CartItem]

@router.post("/cart")
def create_cart(request: CartRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    total = 0
    for item in request.items:
        menu_item = db.query(MenuItem).filter(MenuItem.id == item.menu_item_id).first()
        if not menu_item or not menu_item.available:
            raise HTTPException(status_code=400, detail=f"Item {item.menu_item_id} not available")
        total += menu_item.price * item.quantity
    
    cart_id = str(uuid.uuid4())
    return {"total": total, "cart_id": cart_id, "items": request.items}

@router.post("/create-order")
def create_order(cart_id: str, payment_id: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # For simplicity, assume cart is passed or stored; here we create order directly
    # In real app, store cart in session or DB
    order = Order(
        id=str(uuid.uuid4()),
        user_id=current_user.id,
        total_amount=0,  # Calculate from cart
        status=OrderStatus.pending,
        token_number=f"{uuid.uuid4().hex[:6].upper()}",
        payment_id=payment_id
    )
    db.add(order)
    db.commit()
    db.refresh(order)
    return {"order_id": order.id, "token_number": order.token_number}

@router.post("/verify-payment")
def verify_payment(razorpay_order_id: str, razorpay_payment_id: str, razorpay_signature: str):
    try:
        client.utility.verify_payment_signature({
            'razorpay_order_id': razorpay_order_id,
            'razorpay_payment_id': razorpay_payment_id,
            'razorpay_signature': razorpay_signature
        })
        return {"status": "success"}
    except:
        raise HTTPException(status_code=400, detail="Payment verification failed")

@router.get("/")
def get_orders(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    orders = db.query(Order).filter(Order.user_id == current_user.id).all()
    return [{"id": o.id, "status": o.status.value, "token_number": o.token_number, "total_amount": o.total_amount} for o in orders]
