import os
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User
from ..schemas import AuthResponse, UserLogin, UserOut, UserRegister
from ..services.security import (
    create_access_token,
    get_current_user,
    hash_password,
    verify_password,
)

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


def _build_auth_response(user: User) -> AuthResponse:
    token = create_access_token(user)
    return AuthResponse(
        id=user.id,
        email=user.email,
        username=user.username,
        name=user.username,
        avatar_url=user.avatar_url,
        selected_instrument=user.selected_instrument,
        active_instrument=user.selected_instrument,
        experience_level=user.experience_level,
        role=user.role,
        level=user.level,
        xp=user.xp,
        streak_days=user.streak_days,
        streak_count=user.streak_days,
        daily_practice_target=user.daily_practice_target,
        weekly_goal_days=user.weekly_goal_days,
        preferred_practice_duration=user.preferred_practice_duration,
        created_at=user.created_at,
        access_token=token,
        token_type="bearer",
    )


@router.post("/register", response_model=AuthResponse)
def register_user(payload: UserRegister, db: Session = Depends(get_db)):
    normalized_email = payload.email.strip().lower()
    existing = db.query(User).filter(User.email == normalized_email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists.",
        )

    bootstrap_admin_email = os.getenv("ADMIN_BOOTSTRAP_EMAIL", "").strip().lower()
    assigned_role = "admin" if bootstrap_admin_email and normalized_email == bootstrap_admin_email else "learner"

    user = User(
        email=normalized_email,
        username=payload.username,
        hashed_password=hash_password(payload.password),
        avatar_url=payload.avatar_url,
        selected_instrument=payload.selected_instrument or "guitar",
        experience_level=payload.experience_level or "Beginner",
        role=assigned_role,
        level=1,
        xp=0,
        streak_days=0,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return _build_auth_response(user)


@router.post("/login", response_model=AuthResponse)
def login_user(payload: UserLogin, db: Session = Depends(get_db)):
    normalized_email = payload.email.strip().lower()
    user = db.query(User).filter(User.email == normalized_email).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )
    return _build_auth_response(user)


@router.get("/me", response_model=UserOut)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user
