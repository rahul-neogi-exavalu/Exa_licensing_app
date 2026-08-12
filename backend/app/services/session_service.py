import uuid
from datetime import datetime, timedelta

from sqlalchemy.orm import Session as DbSession

from app.config.settings import get_settings
from app.models.session import Session

settings = get_settings()


def create_session(db: DbSession, user_id: uuid.UUID, tenant_id: uuid.UUID) -> Session:
    now = datetime.utcnow()
    session = Session(
        session_id=uuid.uuid4(),
        user_id=user_id,
        tenant_id=tenant_id,
        created_at=now,
        expires_at=now + timedelta(hours=settings.session_ttl_hours),
        last_accessed=now,
        is_active=True,
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


def get_valid_session(db: DbSession, session_id: uuid.UUID) -> Session | None:
    session = db.query(Session).filter(Session.session_id == session_id).one_or_none()
    if session is None:
        return None
    if not session.is_active:
        return None
    if session.expires_at < datetime.utcnow():
        return None

    session.last_accessed = datetime.utcnow()
    db.commit()
    return session


def invalidate_session(db: DbSession, session_id: uuid.UUID) -> None:
    session = db.query(Session).filter(Session.session_id == session_id).one_or_none()
    if session is None:
        return
    session.is_active = False
    db.commit()
