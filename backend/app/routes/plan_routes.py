from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.controllers.plan_controller import handle_list_plans
from app.database.connection import get_db
from app.schemas.plan import PlanRead

router = APIRouter(prefix="/api/plans", tags=["plans"])


@router.get("", response_model=list[PlanRead])
def list_plans_route(db: Session = Depends(get_db)) -> list[PlanRead]:
    return handle_list_plans(db)
