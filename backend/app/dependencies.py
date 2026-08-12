import uuid

from fastapi import Depends, Request
from sqlalchemy.orm import Session as DbSession

from app.database.connection import get_db
from app.exceptions.errors import InvalidSessionError
from app.models.session import Session
from app.services.session_service import get_valid_session

SESSION_COOKIE_NAME = "session_id"


def get_current_session(request: Request, db: DbSession = Depends(get_db)) -> Session:
    raw_session_id = request.cookies.get(SESSION_COOKIE_NAME)
    if not raw_session_id:
        raise InvalidSessionError()

    try:
        session_id = uuid.UUID(raw_session_id)
    except ValueError:
        raise InvalidSessionError() from None

    session = get_valid_session(db, session_id)
    if session is None:
        raise InvalidSessionError()

    return session
