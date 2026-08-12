from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session as DbSession

from app.controllers.auth_controller import (
    handle_get_session,
    handle_login,
    handle_logout,
    handle_register,
)
from app.database.connection import get_db
from app.dependencies import get_current_session
from app.exceptions.errors import InvalidSessionError
from app.models.session import Session
from app.schemas.auth import LoginRequest, LoginResponse, RegisterRequest, RegisterResponse, SessionResponse
from app.services.user_service import get_user_by_id

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=RegisterResponse, status_code=201)
def register(payload: RegisterRequest, db: DbSession = Depends(get_db)) -> RegisterResponse:
    return handle_register(db, payload)


@router.post("/login", response_model=LoginResponse, status_code=200)
def login(
    payload: LoginRequest, response: Response, db: DbSession = Depends(get_db)
) -> LoginResponse:
    return handle_login(db, payload, response)


@router.get("/session", response_model=SessionResponse, status_code=200)
def get_session(
    db: DbSession = Depends(get_db), session: Session = Depends(get_current_session)
) -> SessionResponse:
    user = get_user_by_id(db, session.user_id)
    if user is None:
        raise InvalidSessionError()
    return handle_get_session(user)


@router.post("/logout", status_code=204)
def logout(
    response: Response,
    db: DbSession = Depends(get_db),
    session: Session = Depends(get_current_session),
) -> None:
    handle_logout(db, session, response)
