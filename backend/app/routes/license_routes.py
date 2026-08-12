from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.controllers.license_controller import (
    handle_create_license,
    handle_list_my_licenses,
    handle_upgrade_license,
)
from app.database.connection import get_db
from app.dependencies import get_current_session
from app.models.session import Session as UserSession
from app.schemas.license import (
    BuyPlanRequest,
    BuyPlanResponse,
    LicenseRead,
    UpgradeLicenseRequest,
    UpgradeLicenseResponse,
)

router = APIRouter(prefix="/api/licenses", tags=["licenses"])


@router.post("", response_model=BuyPlanResponse, status_code=201)
def create_license_route(
    payload: BuyPlanRequest,
    db: Session = Depends(get_db),
    session: UserSession = Depends(get_current_session),
) -> BuyPlanResponse:
    return handle_create_license(db, session, payload)


@router.post("/upgrade", response_model=UpgradeLicenseResponse, status_code=200)
def upgrade_license_route(
    payload: UpgradeLicenseRequest,
    db: Session = Depends(get_db),
    session: UserSession = Depends(get_current_session),
) -> UpgradeLicenseResponse:
    return handle_upgrade_license(db, session, payload)


@router.get("/me", response_model=list[LicenseRead])
def list_my_licenses_route(
    db: Session = Depends(get_db),
    session: UserSession = Depends(get_current_session),
) -> list[LicenseRead]:
    return handle_list_my_licenses(db, session)
