from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.controllers.license_controller import handle_create_license
from app.database.connection import get_db
from app.dependencies import get_current_session
from app.models.session import Session as UserSession
from app.schemas.license import BuyPlanRequest, BuyPlanResponse

router = APIRouter(prefix="/api/licenses", tags=["licenses"])


@router.post("", response_model=BuyPlanResponse, status_code=201)
def create_license_route(
    payload: BuyPlanRequest,
    db: Session = Depends(get_db),
    session: UserSession = Depends(get_current_session),
) -> BuyPlanResponse:
    return handle_create_license(db, session, payload)
