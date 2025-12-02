
from fastapi import APIRouter, Query, UploadFile, File
from typing import Optional

router = APIRouter()

SAMPLE_TOURS = [
    {"id":1, "title":"Kabul City Highlights", "price":50, "stars":4, "region":"Kabul", "image":"/assets/kabul.jpg"},
    {"id":2, "title":"Band-e Amir Lakes", "price":120, "stars":5, "region":"Bamyan", "image":"/assets/bandeamir.jpg"},
    {"id":3, "title":"Herat Historic Tour", "price":80, "stars":4, "region":"Herat", "image":"/assets/herat.jpg"},
]

@router.get('/')
def list_tours(min_price: Optional[float]=Query(None), max_price: Optional[float]=Query(None), stars: Optional[int]=Query(None), region: Optional[str]=Query(None)):
    results = SAMPLE_TOURS
    if min_price is not None:
        results = [t for t in results if t['price'] >= min_price]
    if max_price is not None:
        results = [t for t in results if t['price'] <= max_price]
    if stars is not None:
        results = [t for t in results if t['stars'] == stars]
    if region:
        results = [t for t in results if t['region'].lower() == region.lower()]
    return results
