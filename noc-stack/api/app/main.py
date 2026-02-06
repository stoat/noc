from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
import os

from .db import engine, Base, get_db
from .models import User, Bike
from .auth import hash_password, verify_password, create_access_token

# Initialize FastAPI app
app = FastAPI(title="NOC API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:3000").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables on startup
@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)

class RegisterIn(BaseModel):
    username: str
    password: str

class LoginIn(BaseModel):
    username: str
    password: str

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"

@app.post("/auth/register", response_model=TokenOut)
def register(data: RegisterIn, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.username == data.username).first()
    if existing:
        raise HTTPException(status_code=409, detail="Username already exists")

    user = User(username=data.username, password_hash=hash_password(data.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return TokenOut(access_token=create_access_token(subject=user.username))

@app.post("/auth/login", response_model=TokenOut)
def login(data: LoginIn, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == data.username).first()
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return TokenOut(access_token=create_access_token(subject=user.username))

class BikeCreate(BaseModel):
    forename: str | None = None
    year: str | None = None
    model: str | None = None
    reg: str | None = None

@app.post("/me/bikes")
def add_bike(payload: BikeCreate, db: Session = Depends(get_db)):
    # For now: you’ll wire “current user” once we add JWT dependency below.
    # Temporary: create or use a default user in dev.
    user = db.query(User).filter(User.username == "dev").first()
    if not user:
        user = User(username="dev", password_hash=hash_password("dev"))
        db.add(user)
        db.commit()
        db.refresh(user)

    bike = Bike(owner_id=user.id, **payload.model_dump())
    db.add(bike)
    db.commit()
    db.refresh(bike)
    return {"id": bike.id}

@app.get("/me/bikes")
def list_bikes(db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == "dev").first()
    if not user:
        return []
    bikes = db.query(Bike).filter(Bike.owner_id == user.id).order_by(Bike.id.desc()).all()
    return [
        {"id": b.id, "forename": b.forename, "year": b.year, "model": b.model, "reg": b.reg}
        for b in bikes
    ]
