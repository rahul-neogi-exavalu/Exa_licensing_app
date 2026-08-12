from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.exceptions.errors import (
    DuplicateEmailError,
    InactiveUserError,
    InvalidCredentialsError,
)
from app.models.user import User
from app.schemas.auth import LoginRequest, RegisterRequest
from app.services.password_service import hash_password, verify_password
from app.services.tenant_service import get_or_create_tenant
from app.services.user_service import create_user, get_user_by_normalized_email
from app.utils.normalization import normalize_email, normalize_tenant_name


def register_user(db: Session, payload: RegisterRequest) -> User:
    normalized_email = normalize_email(payload.email)
    normalized_tenant_name = normalize_tenant_name(payload.tenant_name)

    if get_user_by_normalized_email(db, normalized_email) is not None:
        raise DuplicateEmailError()

    tenant = get_or_create_tenant(db, normalized_tenant_name, payload.domain)

    pass_hash = hash_password(payload.password)
    user = create_user(
        db,
        tenant_id=tenant.tenant_id,
        normalized_email=normalized_email,
        full_name=payload.full_name,
        pass_hash=pass_hash,
    )

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        # A concurrent registration won the race on the same email.
        if get_user_by_normalized_email(db, normalized_email) is not None:
            raise DuplicateEmailError() from None
        raise

    db.refresh(user)
    return user


def authenticate_user(db: Session, payload: LoginRequest) -> User:
    normalized_email = normalize_email(payload.email)
    user = get_user_by_normalized_email(db, normalized_email)

    if user is None or not verify_password(payload.password, user.pass_hash):
        raise InvalidCredentialsError()

    if not user.is_active:
        raise InactiveUserError()

    return user
