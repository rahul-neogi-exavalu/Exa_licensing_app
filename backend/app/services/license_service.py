import secrets
import uuid
from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.exceptions.errors import LicenseNotFoundError
from app.models.license import License

FAR_FUTURE_EXPIRY = datetime(9999, 12, 31, 23, 59, 59, tzinfo=timezone.utc)


def generate_license_key() -> str:
    return secrets.token_hex(16).upper()


def get_active_license_by_key(db: Session, license_key: str) -> License | None:
    return (
        db.query(License)
        .filter(License.license_key == license_key, License.is_active == True)  # noqa: E712
        .one_or_none()
    )


def list_active_licenses(db: Session, tenant_id: uuid.UUID, user_id: uuid.UUID) -> list[License]:
    return (
        db.query(License)
        .filter(
            License.tenant_id == tenant_id,
            License.user_id == user_id,
            License.is_active == True,  # noqa: E712
        )
        .all()
    )


def create_license(
    db: Session,
    tenant_id: uuid.UUID,
    user_id: uuid.UUID,
    product_id: uuid.UUID,
    plan_id: uuid.UUID,
) -> License:
    license_ = License(
        product_id=product_id,
        plan_id=plan_id,
        tenant_id=tenant_id,
        user_id=user_id,
        license_key=generate_license_key(),
        is_active=True,
        expires_at=FAR_FUTURE_EXPIRY,
    )
    db.add(license_)
    db.commit()
    db.refresh(license_)
    return license_


def upgrade_license(
    db: Session,
    tenant_id: uuid.UUID,
    user_id: uuid.UUID,
    existing_license_key: str,
    new_plan_id: uuid.UUID,
) -> License:
    existing = get_active_license_by_key(db, existing_license_key)
    if (
        existing is None
        or existing.tenant_id != tenant_id
        or existing.user_id != user_id
    ):
        raise LicenseNotFoundError()

    try:
        now = datetime.now(timezone.utc)
        existing.is_active = False
        existing.expires_at = now

        new_license = License(
            product_id=existing.product_id,
            plan_id=new_plan_id,
            tenant_id=tenant_id,
            user_id=user_id,
            license_key=generate_license_key(),
            is_active=True,
            expires_at=FAR_FUTURE_EXPIRY,
        )
        db.add(new_license)
        db.commit()
    except Exception:
        db.rollback()
        raise

    db.refresh(new_license)
    return new_license
