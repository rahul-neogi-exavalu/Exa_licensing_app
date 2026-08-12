from sqlalchemy.orm import Session

from app.models.plan import Plan


def list_plans(db: Session) -> list[Plan]:
    return db.query(Plan).order_by(Plan.default_max_data_sources).all()
