from sqlalchemy.orm import Session

from app.exceptions.errors import InvalidPlanError, InvalidProductError
from app.models.session import Session as UserSession
from app.schemas.license import (
    BuyPlanRequest,
    BuyPlanResponse,
    LicenseRead,
    UpgradeLicenseRequest,
    UpgradeLicenseResponse,
)
from app.services.license_service import create_license, list_active_licenses, upgrade_license
from app.services.plan_service import get_plan_by_id
from app.services.product_service import get_active_product_by_id


def handle_create_license(
    db: Session, session: UserSession, payload: BuyPlanRequest
) -> BuyPlanResponse:
    if get_plan_by_id(db, payload.plan_id) is None:
        raise InvalidPlanError()

    if get_active_product_by_id(db, payload.product_id) is None:
        raise InvalidProductError()

    license_ = create_license(
        db,
        tenant_id=session.tenant_id,
        user_id=session.user_id,
        product_id=payload.product_id,
        plan_id=payload.plan_id,
    )
    return BuyPlanResponse(
        message="License created successfully", license=LicenseRead.model_validate(license_)
    )


def handle_upgrade_license(
    db: Session, session: UserSession, payload: UpgradeLicenseRequest
) -> UpgradeLicenseResponse:
    if get_plan_by_id(db, payload.new_plan_id) is None:
        raise InvalidPlanError()

    new_license = upgrade_license(
        db,
        tenant_id=session.tenant_id,
        user_id=session.user_id,
        existing_license_key=payload.existing_license_key,
        new_plan_id=payload.new_plan_id,
    )
    return UpgradeLicenseResponse(
        message="License upgraded successfully", license=LicenseRead.model_validate(new_license)
    )


def handle_list_my_licenses(db: Session, session: UserSession) -> list[LicenseRead]:
    licenses = list_active_licenses(db, tenant_id=session.tenant_id, user_id=session.user_id)
    return [LicenseRead.model_validate(license_) for license_ in licenses]
