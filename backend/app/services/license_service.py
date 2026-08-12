import secrets
import uuid
from datetime import datetime, timedelta, timezone

from sqlalchemy.orm import Session

from app.config.settings import get_settings
from app.models.license import License

settings = get_settings()


def generate_license_key() -> str:
    return secrets.token_hex(16).upper()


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
        expires_at=datetime.now(timezone.utc) + timedelta(days=settings.license_validity_days),
    )
    db.add(license_)
    db.commit()
    db.refresh(license_)
    return license_
