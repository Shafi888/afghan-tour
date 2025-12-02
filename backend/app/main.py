
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import tours, auth, bookings, users
from app.database import engine, Base
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Afghan Tour API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(tours.router, prefix="/tours", tags=["tours"])
app.include_router(bookings.router, prefix="/bookings", tags=["bookings"])

@app.get('/')
def read_root():
    return {"message": "Welcome to Afghan Tour API"}
