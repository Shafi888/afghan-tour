
from fastapi import APIRouter
router = APIRouter()

@router.post('/')
def create_booking(payload: dict):
    return {"status": "ok", "booking_id": 12345}
