import hashlib
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User
from ..schemas import UserRegister, UserLogin, UserOut

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


def hash_password(password: str) -> str:
    salt = "vibex_salt_key_2026"
    return hashlib.sha256((password + salt).encode("utf-8")).hexdigest()


@router.post("/register", response_model=UserOut)
def register_user(payload: UserRegister, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists."
        )

    user = User(
        name=payload.name,
        email=payload.email,
        hashed_password=hash_password(payload.password),
        experience_level=payload.experience_level or "Beginner",
        active_instrument=payload.active_instrument or "guitar",
        streak_count=7,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.post("/login", response_model=UserOut)
def login_user(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or user.hashed_password != hash_password(payload.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password."
        )
    return user


@router.get("/me", response_model=UserOut)
def get_current_user(email: str = "guest@vibex.music", db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == email).first()
    if not user:
        # Auto-create demo/guest user if first run
        user = User(
            name="Vibex Musician",
            email=email,
            hashed_password=hash_password("guest123"),
            active_instrument="guitar",
            experience_level="Beginner",
            streak_count=7,
        )
        db.add(user)
        db.commit()
        db.refresh(user)
    return user
