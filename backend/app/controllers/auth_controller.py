from sqlalchemy.orm import Session

from app.schemas.auth import LoginRequest, LoginResponse, RegisterRequest, RegisterResponse
from app.schemas.user import UserRead
from app.services.auth_service import authenticate_user, register_user


def handle_register(db: Session, payload: RegisterRequest) -> RegisterResponse:
    user = register_user(db, payload)
    return RegisterResponse(message="Registration successful", user=UserRead.model_validate(user))


def handle_login(db: Session, payload: LoginRequest) -> LoginResponse:
    user = authenticate_user(db, payload)
    return LoginResponse(message="Login successful", user=UserRead.model_validate(user))
