import uuid

from sqlalchemy.orm import Session

from app.models.user import User


def get_user_by_normalized_email(db: Session, normalized_email: str) -> User | None:
    return db.query(User).filter(User.email == normalized_email).one_or_none()


def get_user_by_id(db: Session, user_id: uuid.UUID) -> User | None:
    return db.query(User).filter(User.user_id == user_id).one_or_none()


def create_user(
    db: Session,
    tenant_id: uuid.UUID,
    normalized_email: str,
    full_name: str,
    pass_hash: str,
) -> User:
    user = User(
        tenant_id=tenant_id,
        email=normalized_email,
        full_name=full_name,
        pass_hash=pass_hash,
        is_active=True,
    )
    db.add(user)
    db.flush()
    return user
