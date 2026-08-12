from sqlalchemy.orm import Session

from app.schemas.plan import PlanRead
from app.services.plan_service import list_plans


def handle_list_plans(db: Session) -> list[PlanRead]:
    plans = list_plans(db)
    return [PlanRead.model_validate(plan) for plan in plans]
