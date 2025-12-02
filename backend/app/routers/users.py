
from fastapi import APIRouter
router = APIRouter()

@router.get('/me')
def me():
    return {"message": "user info (mock)"}
