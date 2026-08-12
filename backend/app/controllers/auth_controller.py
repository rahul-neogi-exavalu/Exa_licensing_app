from datetime import timezone

from fastapi import Response
from sqlalchemy.orm import Session as DbSession

from app.config.settings import get_settings
from app.dependencies import SESSION_COOKIE_NAME
from app.models.session import Session
from app.models.user import User
from app.schemas.auth import (
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
    SessionResponse,
)
from app.schemas.user import UserRead
from app.services.auth_service import authenticate_user, register_user
from app.services.session_service import create_session, invalidate_session

settings = get_settings()


def _set_session_cookie(response: Response, session: Session) -> None:
    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=str(session.session_id),
        httponly=True,
        samesite="lax",
        secure=settings.environment != "development",
        expires=session.expires_at.replace(tzinfo=timezone.utc),
        path="/",
    )


def handle_register(db: DbSession, payload: RegisterRequest) -> RegisterResponse:
    user = register_user(db, payload)
    return RegisterResponse(message="Registration successful", user=UserRead.model_validate(user))


def handle_login(db: DbSession, payload: LoginRequest, response: Response) -> LoginResponse:
    user = authenticate_user(db, payload)
    session = create_session(db, user_id=user.user_id, tenant_id=user.tenant_id)
    _set_session_cookie(response, session)
    return LoginResponse(message="Login successful", user=UserRead.model_validate(user))


def handle_get_session(user: User) -> SessionResponse:
    return SessionResponse(
        user=UserRead.model_validate(user), tenant_name=user.tenant.tenant_name
    )


def handle_logout(db: DbSession, session: Session, response: Response) -> None:
    invalidate_session(db, session.session_id)
    response.delete_cookie(key=SESSION_COOKIE_NAME, path="/")
