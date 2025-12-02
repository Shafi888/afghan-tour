
from fastapi import APIRouter
from app.database import SessionLocal
from app import models
from app.auth import get_password_hash

router = APIRouter()

@router.post('/signup')
def signup(data: dict):
    db = SessionLocal()
    user = models.User(email=data.get('email'), phone=data.get('phone'), hashed_password=get_password_hash(data.get('password')))
    db.add(user)
    db.commit()
    db.refresh(user)
    return {"id": user.id, "email": user.email}
