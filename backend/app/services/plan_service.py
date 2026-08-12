import uuid

from sqlalchemy.orm import Session

from app.models.plan import Plan


def list_plans(db: Session) -> list[Plan]:
    return db.query(Plan).order_by(Plan.default_max_data_sources).all()


def get_plan_by_id(db: Session, plan_id: uuid.UUID) -> Plan | None:
    return db.query(Plan).filter(Plan.plan_id == plan_id).one_or_none()
